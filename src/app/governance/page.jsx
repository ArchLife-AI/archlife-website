import { useEffect, useState } from 'react';
import { PageShell } from '@/components/PageShell/PageShell';
import { loadEvalReport } from './evalReport';

const REPOSITORIES = [
  { name: 'medevolv-mentor', label: 'Medevolv Mentor' },
  { name: 'hospital-simulator', label: 'Hospital Simulator' },
  { name: 'ps11-copilot', label: 'PS11 Copilot' },
];

const STATUS_COLORS = {
  pass: '#8bbf9f',
  fail: '#d8877a',
  partial: '#d8b27a',
  not_run: '#9ca3af',
};

function ReportCard({ repository, state }) {
  const shellStyle = {
    border: '1px solid rgba(200,139,90,0.2)',
    background: 'rgba(13,15,18,0.68)',
    padding: 'clamp(1.25rem,3vw,2rem)',
    minWidth: 0,
  };

  if (state.kind !== 'ok' && state.kind !== 'stale') {
    const messages = {
      loading: 'Checking the latest published report…',
      missing: 'No report published yet',
      invalid: 'Report invalid',
      unavailable: 'Report unavailable right now',
    };
    const label = state.kind === 'loading' ? 'Loading' : messages[state.kind];
    return (
      <article aria-label={`${repository.label} evaluation report`} style={shellStyle}>
        <h2 style={styles.repoTitle}>{repository.label}</h2>
        <p role="status" style={styles.stateText}>{label}</p>
        {state.kind === 'invalid' && (
          <p style={styles.detailText}>
            The published JSON does not match the evaluation report contract.
          </p>
        )}
      </article>
    );
  }

  const { report } = state;
  const commitUrl = `https://github.com/${report.repo}/commit/${report.commit_sha}`;
  return (
    <article aria-label={`${repository.label} evaluation report`} style={shellStyle}>
      <div style={styles.cardHeading}>
        <h2 style={styles.repoTitle}>{repository.label}</h2>
        <span
          style={{
            ...styles.status,
            color: state.kind === 'stale' ? '#d8b27a' : STATUS_COLORS[report.overall_status],
            borderColor:
              state.kind === 'stale'
                ? 'rgba(216,178,122,0.4)'
                : 'rgba(200,139,90,0.28)',
          }}
        >
          {state.kind === 'stale' ? 'Stale' : report.overall_status.replace('_', ' ')}
        </span>
      </div>
      {state.kind === 'stale' && (
        <p role="status" style={styles.stateText}>
          Stale — this report is more than 14 days old.
        </p>
      )}
      <dl style={styles.metadata}>
        <div>
          <dt style={styles.term}>Commit</dt>
          <dd style={styles.definition}>
            <a href={commitUrl} target="_blank" rel="noopener noreferrer" style={styles.link}>
              {report.commit_sha.slice(0, 7)}
            </a>
          </dd>
        </div>
        <div>
          <dt style={styles.term}>Generated at</dt>
          <dd style={styles.definition}>
            <time dateTime={report.generated_at}>{report.generated_at}</time>
          </dd>
        </div>
      </dl>
      <h3 style={styles.suitesHeading}>Test suites</h3>
      {report.suites.length === 0 ? (
        <p style={styles.detailText}>No suites are listed in this report.</p>
      ) : (
        <div style={styles.suites}>
          {report.suites.map((suite) => (
            <section key={suite.name} style={styles.suite}>
              <div style={styles.suiteHeading}>
                <h4 style={styles.suiteName}>{suite.name}</h4>
                <span style={{ ...styles.suiteStatus, color: STATUS_COLORS[suite.status] }}>
                  {suite.status.replace('_', ' ')}
                </span>
              </div>
              <dl style={styles.counts}>
                {[
                  ['Passed', suite.passed],
                  ['Failed', suite.failed],
                  ['Skipped', suite.skipped],
                  ['Deselected', suite.deselected],
                ].map(([label, count]) => (
                  <div key={label}>
                    <dt style={styles.term}>{label}</dt>
                    <dd style={styles.definition}>{count}</dd>
                  </div>
                ))}
              </dl>
              {suite.notes.trim() && <p style={styles.detailText}>{suite.notes}</p>}
            </section>
          ))}
        </div>
      )}
      <div style={styles.abstention}>
        <h3 style={styles.suitesHeading}>Abstention</h3>
        <p style={styles.abstentionText}>
          {report.abstention === null
            ? 'No abstention statement was supplied.'
            : report.abstention}
        </p>
      </div>
    </article>
  );
}

export const meta = () => [
  { title: 'Systems & Governance Scorecard | ArchLife' },
  {
    name: 'description',
    content:
      'Latest published evaluation reports for ArchLife systems, with explicit freshness and scope limitations.',
  },
];

export default function GovernancePage() {
  const [reports, setReports] = useState({});

  useEffect(() => {
    const controller = new AbortController();
    for (const repository of REPOSITORIES) {
      loadEvalReport(repository.name, fetch, Date.now(), controller.signal).then((state) => {
        if (!controller.signal.aborted) {
          setReports((current) => ({ ...current, [repository.name]: state }));
        }
      });
    }
    return () => controller.abort();
  }, []);

  return (
    <PageShell>
      <main style={styles.main}>
        <header style={styles.header}>
          <p style={styles.eyebrow}>Systems &amp; Governance</p>
          <h1 style={styles.title}>Scorecard</h1>
          <p style={styles.intro}>
            Published evaluation reports for selected systems. Each report is fetched
            directly from its repository and linked to the commit it describes.
          </p>
        </header>
        <div style={styles.cards}>
          {REPOSITORIES.map((repository) => (
            <ReportCard
              key={repository.name}
              repository={repository}
              state={reports[repository.name] || { kind: 'loading' }}
            />
          ))}
        </div>
        <p style={styles.footnote}>
          Counts are test-runner counts for the cited commit; they are not accuracy or
          clinical-safety benchmarks.
        </p>
      </main>
    </PageShell>
  );
}

const styles = {
  main: {
    position: 'relative',
    zIndex: 1,
    maxWidth: 1280,
    margin: '0 auto',
    padding: 'clamp(8rem,14vw,12rem) clamp(1.25rem,5vw,4rem) 6rem',
  },
  header: { maxWidth: 760, marginBottom: '3.5rem' },
  eyebrow: {
    color: '#C88B5A',
    fontSize: '0.68rem',
    letterSpacing: '0.22em',
    textTransform: 'uppercase',
  },
  title: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: 'clamp(3rem,8vw,6rem)',
    lineHeight: 0.95,
    fontWeight: 300,
    margin: '0.5rem 0 1.5rem',
  },
  intro: {
    color: '#9CA3AF',
    fontSize: '0.95rem',
    lineHeight: 1.8,
    maxWidth: 600,
  },
  cards: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
    gap: '1rem',
  },
  repoTitle: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '1.6rem',
    fontWeight: 400,
    margin: 0,
  },
  cardHeading: {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.75rem',
  },
  status: {
    border: '1px solid',
    borderRadius: '2rem',
    padding: '0.35rem 0.7rem',
    fontSize: '0.65rem',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
  },
  stateText: { color: '#D8B27A', fontSize: '0.78rem', lineHeight: 1.6 },
  metadata: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
    gap: '0.8rem',
    margin: '1.5rem 0',
  },
  term: {
    color: '#9CA3AF',
    fontSize: '0.62rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },
  definition: {
    margin: '0.35rem 0 0',
    color: '#F3EFE7',
    fontSize: '0.78rem',
    overflowWrap: 'anywhere',
  },
  link: { color: '#D8B27A', textDecoration: 'underline', textUnderlineOffset: 3 },
  suitesHeading: {
    color: '#C88B5A',
    fontSize: '0.65rem',
    fontWeight: 400,
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    margin: '1.5rem 0 0.8rem',
  },
  suites: { display: 'grid', gap: '0.7rem' },
  suite: {
    borderTop: '1px solid rgba(156,163,175,0.12)',
    paddingTop: '0.8rem',
  },
  suiteHeading: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: '0.5rem',
  },
  suiteName: { fontSize: '0.78rem', fontWeight: 500, margin: 0 },
  suiteStatus: {
    fontSize: '0.62rem',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  counts: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    gap: '0.4rem',
    margin: '0.8rem 0',
  },
  detailText: { color: '#9CA3AF', fontSize: '0.72rem', lineHeight: 1.6 },
  abstention: {
    borderTop: '1px solid rgba(156,163,175,0.12)',
    marginTop: '1.2rem',
    paddingTop: '0.2rem',
  },
  abstentionText: {
    color: '#C8C2B8',
    fontSize: '0.78rem',
    lineHeight: 1.7,
    whiteSpace: 'pre-wrap',
  },
  footnote: {
    color: '#9CA3AF',
    fontSize: '0.72rem',
    lineHeight: 1.7,
    marginTop: '1.5rem',
  },
};
