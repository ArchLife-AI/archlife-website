import { describe, expect, it, vi } from 'vitest';
import { EVAL_REPOSITORIES, loadEvalReport } from './evalReport';

const NOW = Date.parse('2026-12-17T00:00:00Z');
const REPOSITORY = EVAL_REPOSITORIES[0];
const REPO = `${REPOSITORY.owner}/${REPOSITORY.name}`;

function report(overrides: Record<string, unknown> = {}) {
  return {
    schema_version: '1.0',
    repo: REPO,
    commit_sha: 'a'.repeat(40),
    ref: 'refs/heads/main',
    generated_at: '2026-12-10T12:00:00Z',
    runner: {
      os: 'ubuntu-24.04',
      language: 'Python',
      language_version: '3.12.3',
    },
    suites: [
      {
        name: 'unit',
        status: 'pass',
        passed: 17,
        failed: 0,
        skipped: 0,
        deselected: 0,
        notes: '',
      },
    ],
    overall_status: 'pass',
    abstention: 'Integration tests were not run.',
    ...overrides,
  };
}

function response(
  status: number,
  body?: unknown,
): Pick<Response, 'ok' | 'status' | 'json'> {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  };
}

describe('loadEvalReport', () => {
  it.each(EVAL_REPOSITORIES)(
    'fetches and validates the canonical $owner/$name repository',
    async (repository) => {
      const expectedRepo = `${repository.owner}/${repository.name}`;
      const fetcher = async (url: string) => {
        expect(url).toBe(
          `https://raw.githubusercontent.com/${expectedRepo}/eval-reports/eval_report.json`,
        );
        return response(200, report({ repo: expectedRepo }));
      };

      const result = await loadEvalReport(repository, fetcher, NOW);
      expect(result.kind).toBe('ok');
      if (result.kind === 'ok') {
        expect(result.report.repo).toBe(expectedRepo);
      }
    },
  );

  it('preserves runner-provided counts and abstention text', async () => {
    const fetcher = async () => response(200, report());
    const result = await loadEvalReport(REPOSITORY, fetcher, NOW);
    expect(result.kind).toBe('ok');
    if (result.kind === 'ok') {
      expect(result.report.suites[0].passed).toBe(17);
      expect(result.report.abstention).toBe('Integration tests were not run.');
    }
  });

  it('marks a missing published report', async () => {
    const result = await loadEvalReport(
      REPOSITORY,
      async () => response(404),
      NOW,
    );
    expect(result).toEqual({ kind: 'missing' });
  });

  it('rejects JSON that does not match the report contract', async () => {
    const result = await loadEvalReport(
      REPOSITORY,
      async () => response(200, report({ schema_version: '2.0' })),
      NOW,
    );
    expect(result).toEqual({ kind: 'invalid' });
  });

  it('marks a valid report older than fourteen days as stale', async () => {
    const result = await loadEvalReport(
      REPOSITORY,
      async () =>
        response(200, report({ generated_at: '2026-12-02T00:00:00Z' })),
      NOW,
    );
    expect(result.kind).toBe('stale');
  });

  it('accepts a report exactly fourteen days old', async () => {
    const result = await loadEvalReport(
      REPOSITORY,
      async () =>
        response(200, report({ generated_at: '2026-12-03T00:00:00Z' })),
      NOW,
    );
    expect(result.kind).toBe('ok');
  });

  it('rejects skipped suites without an explanatory note', async () => {
    const result = await loadEvalReport(
      REPOSITORY,
      async () =>
        response(
          200,
          report({
            suites: [
              {
                name: 'unit',
                status: 'partial',
                passed: 17,
                failed: 0,
                skipped: 1,
                deselected: 0,
                notes: '',
              },
            ],
          }),
        ),
      NOW,
    );
    expect(result).toEqual({ kind: 'invalid' });
  });

  it.each([
    ['suite array status', { suites: [{ ...report().suites[0], status: ['pass'] }] }],
    ['suite object status', { suites: [{ ...report().suites[0], status: { value: 'pass' } }] }],
    ['overall array status', { overall_status: ['pass'] }],
    ['overall object status', { overall_status: { value: 'pass' } }],
  ])('rejects a non-string %s', async (_label, overrides) => {
    const result = await loadEvalReport(
      REPOSITORY,
      async () => response(200, report(overrides)),
      NOW,
    );
    expect(result).toEqual({ kind: 'invalid' });
  });

  it('rejects counts outside the safe, plausible integer range', async () => {
    const result = await loadEvalReport(
      REPOSITORY,
      async () =>
        response(
          200,
          report({
            suites: [{ ...report().suites[0], passed: 1e300 }],
          }),
        ),
      NOW,
    );
    expect(result).toEqual({ kind: 'invalid' });
  });

  it('returns unavailable when the request exceeds the timeout', async () => {
    vi.useFakeTimers();
    try {
      const fetcher = async (_url: string, init?: RequestInit) =>
        new Promise<Pick<Response, 'ok' | 'status' | 'json'>>((_resolve, reject) => {
          init?.signal?.addEventListener(
            'abort',
            () => reject(new DOMException('Aborted', 'AbortError')),
            { once: true },
          );
        });
      const pending = loadEvalReport(REPOSITORY, fetcher, NOW);

      await vi.advanceTimersByTimeAsync(10_000);
      await expect(pending).resolves.toEqual({ kind: 'unavailable' });
    } finally {
      vi.useRealTimers();
    }
  });

  it('returns unavailable when reading the report exceeds the timeout', async () => {
    vi.useFakeTimers();
    try {
      const fetcher = async (_url: string, init?: RequestInit) => ({
        ok: true,
        status: 200,
        json: async () =>
          new Promise((_resolve, reject) => {
            init?.signal?.addEventListener(
              'abort',
              () => reject(new DOMException('Aborted', 'AbortError')),
              { once: true },
            );
          }),
      });
      const pending = loadEvalReport(REPOSITORY, fetcher, NOW);

      await vi.advanceTimersByTimeAsync(10_000);
      await expect(pending).resolves.toEqual({ kind: 'unavailable' });
    } finally {
      vi.useRealTimers();
    }
  });

  it('requires the UTC timestamp form ending in Z', async () => {
    const result = await loadEvalReport(
      REPOSITORY,
      async () =>
        response(200, report({ generated_at: '2026-12-10T12:00:00+00:00' })),
      NOW,
    );
    expect(result).toEqual({ kind: 'invalid' });
  });
});
