export type EvalSuite = {
  name: string;
  status: 'pass' | 'fail' | 'partial' | 'not_run';
  passed: number;
  failed: number;
  skipped: number;
  deselected: number;
  notes: string;
};

export type EvalReport = {
  schema_version: '1.0';
  repo: string;
  commit_sha: string;
  ref: string;
  generated_at: string;
  runner: {
    os: string;
    language: string;
    language_version: string;
  };
  suites: EvalSuite[];
  overall_status: 'pass' | 'fail' | 'partial' | 'not_run';
  abstention: string | null;
};

export type EvalReportState =
  | { kind: 'ok'; report: EvalReport }
  | { kind: 'stale'; report: EvalReport }
  | { kind: 'missing' }
  | { kind: 'invalid' }
  | { kind: 'unavailable' };

export const EVAL_REPOSITORIES = [
  { owner: 'ArchLife-AI', name: 'medevolv-mentor', label: 'Medevolv Mentor' },
  { owner: 'ArchLife-AI', name: 'hospital-simulator', label: 'Hospital Simulator' },
  { owner: 'dr-ishaanwadhwa', name: 'ps11-copilot', label: 'PS11 Copilot' },
] as const;

export type EvalRepository = (typeof EVAL_REPOSITORIES)[number];

type ReportResponse = Pick<Response, 'ok' | 'status' | 'json'>;
type ReportFetcher = (
  input: string,
  init?: RequestInit,
) => Promise<ReportResponse>;

const REPORT_MAX_AGE_MS = 14 * 24 * 60 * 60 * 1000;
const REPORT_FETCH_TIMEOUT_MS = 10_000;
const MAX_TEST_COUNT = 1_000_000;
const REPORT_STATUSES = new Set(['pass', 'fail', 'partial', 'not_run']);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isReportStatus(value: unknown): value is EvalSuite['status'] {
  return typeof value === 'string' && REPORT_STATUSES.has(value);
}

function isTestCount(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isSafeInteger(value) &&
    value >= 0 &&
    value <= MAX_TEST_COUNT
  );
}

function isUtcTimestamp(value: unknown): value is string {
  if (
    typeof value !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z$/.test(value)
  ) {
    return false;
  }

  const timestamp = Date.parse(value);
  return (
    Number.isFinite(timestamp) &&
    new Date(timestamp).toISOString().slice(0, 19) === value.slice(0, 19)
  );
}

function isSuite(value: unknown): value is EvalSuite {
  if (!isRecord(value)) return false;
  if (!isNonEmptyString(value.name) || !isReportStatus(value.status)) {
    return false;
  }
  if (
    !isTestCount(value.passed) ||
    !isTestCount(value.failed) ||
    !isTestCount(value.skipped) ||
    !isTestCount(value.deselected)
  ) {
    return false;
  }
  if (typeof value.notes !== 'string') return false;

  const requiresNotes =
    value.status === 'partial' || value.skipped > 0 || value.deselected > 0;
  return !requiresNotes || value.notes.trim().length > 0;
}

export function parseEvalReport(
  value: unknown,
  expectedRepo: string,
  now = Date.now(),
): EvalReportState {
  if (!isRecord(value)) return { kind: 'invalid' };
  if (
    value.schema_version !== '1.0' ||
    value.repo !== expectedRepo ||
    !isNonEmptyString(value.ref) ||
    !isUtcTimestamp(value.generated_at) ||
    typeof value.commit_sha !== 'string' ||
    !/^[a-f\d]{40}(?:[a-f\d]{24})?$/i.test(value.commit_sha) ||
    !isRecord(value.runner) ||
    !isNonEmptyString(value.runner.os) ||
    !isNonEmptyString(value.runner.language) ||
    !isNonEmptyString(value.runner.language_version) ||
    !Array.isArray(value.suites) ||
    !value.suites.every(isSuite) ||
    !isReportStatus(value.overall_status) ||
    !(typeof value.abstention === 'string' || value.abstention === null)
  ) {
    return { kind: 'invalid' };
  }

  const report = value as EvalReport;
  const age = now - Date.parse(report.generated_at);
  if (age < 0) return { kind: 'invalid' };
  return age > REPORT_MAX_AGE_MS
    ? { kind: 'stale', report }
    : { kind: 'ok', report };
}

export async function loadEvalReport(
  repository: EvalRepository,
  fetcher: ReportFetcher = fetch,
  now = Date.now(),
  signal?: AbortSignal,
): Promise<EvalReportState> {
  const repo = `${repository.owner}/${repository.name}`;
  const url = `https://raw.githubusercontent.com/${repo}/eval-reports/eval_report.json`;
  const requestController = new AbortController();
  const forwardAbort = () => requestController.abort();
  const timeout = setTimeout(
    () => requestController.abort(),
    REPORT_FETCH_TIMEOUT_MS,
  );
  if (signal?.aborted) {
    requestController.abort();
  } else {
    signal?.addEventListener('abort', forwardAbort, { once: true });
  }

  try {
    let response: ReportResponse;
    try {
      response = await fetcher(url, {
        signal: requestController.signal,
        headers: { Accept: 'application/json' },
      });
    } catch {
      return { kind: 'unavailable' };
    }

    if (response.status === 404) return { kind: 'missing' };
    if (!response.ok) return { kind: 'unavailable' };

    try {
      return parseEvalReport(await response.json(), repo, now);
    } catch {
      return requestController.signal.aborted
        ? { kind: 'unavailable' }
        : { kind: 'invalid' };
    }
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener('abort', forwardAbort);
  }
}
