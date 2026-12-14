/**
 * ProjectMock: a small designed UI illustration shown in place of a
 * screenshot until real screenshots are added in portfolio.js.
 * It is clearly an illustration (no fake data claims): simple shapes in
 * each project's theme.
 */
export default function ProjectMock({ theme, title }) {
  if (theme === "agri") {
    return (
      <div className="mock mock-agri" aria-hidden="true">
        <div className="mock-top"><i /><i /><i /><b>{title}</b></div>
        <div className="mock-agri-body">
          <div className="mock-agri-hero"><span className="sun" /><span className="hill h1" /><span className="hill h2" /></div>
          <div className="mock-agri-row">
            <span /><span /><span />
          </div>
          <div className="mock-lines"><em /><em /></div>
        </div>
      </div>
    );
  }
  if (theme === "gym") {
    return (
      <div className="mock mock-gym" aria-hidden="true">
        <div className="mock-top"><i /><i /><i /><b>{title}</b></div>
        <div className="mock-gym-body">
          <aside><em /><em /><em /><em /></aside>
          <div>
            <div className="mock-gym-tiles"><span /><span /><span /></div>
            <div className="mock-gym-chart">
              {[40, 65, 50, 80, 60, 90, 72].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="mock mock-career" aria-hidden="true">
      <div className="mock-top"><i /><i /><i /><b>{title}</b></div>
      <div className="mock-career-body">
        {["1st year", "2nd year", "3rd year", "4th year"].map((y, i) => (
          <div key={y} className="mock-step" style={{ "--i": i }}>
            <span className="dot" />
            <span className="lbl">{y}</span>
            <span className="bar" />
          </div>
        ))}
      </div>
    </div>
  );
}
