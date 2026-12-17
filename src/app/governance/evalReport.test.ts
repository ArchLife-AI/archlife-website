import { describe, expect, it } from 'vitest';
import { loadEvalReport } from './evalReport';

const NOW = Date.parse('2026-12-17T00:00:00Z');
const REPO = 'ArchLife-AI/medevolv-mentor';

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
  it('accepts a current report and preserves runner-provided counts', async () => {
    const fetcher = async (url: string) => {
      expect(url).toBe(
        'https://raw.githubusercontent.com/ArchLife-AI/medevolv-mentor/eval-reports/eval_report.json',
      );
      return response(200, report());
    };

    const result = await loadEvalReport('medevolv-mentor', fetcher, NOW);
    expect(result.kind).toBe('ok');
    if (result.kind === 'ok') {
      expect(result.report.suites[0].passed).toBe(17);
      expect(result.report.abstention).toBe('Integration tests were not run.');
    }
  });

  it('marks a missing published report', async () => {
    const result = await loadEvalReport(
      'medevolv-mentor',
      async () => response(404),
      NOW,
    );
    expect(result).toEqual({ kind: 'missing' });
  });

  it('rejects JSON that does not match the report contract', async () => {
    const result = await loadEvalReport(
      'medevolv-mentor',
      async () => response(200, report({ schema_version: '2.0' })),
      NOW,
    );
    expect(result).toEqual({ kind: 'invalid' });
  });

  it('marks a valid report older than fourteen days as stale', async () => {
    const result = await loadEvalReport(
      'medevolv-mentor',
      async () =>
        response(200, report({ generated_at: '2026-12-02T00:00:00Z' })),
      NOW,
    );
    expect(result.kind).toBe('stale');
  });

  it('accepts a report exactly fourteen days old', async () => {
    const result = await loadEvalReport(
      'medevolv-mentor',
      async () =>
        response(200, report({ generated_at: '2026-12-03T00:00:00Z' })),
      NOW,
    );
    expect(result.kind).toBe('ok');
  });

  it('rejects skipped suites without an explanatory note', async () => {
    const result = await loadEvalReport(
      'medevolv-mentor',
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
});
