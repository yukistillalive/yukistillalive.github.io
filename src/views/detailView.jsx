import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";

export function DetailView({ project, content, loading, error, onBack }) {
  return (
    <div className="detail-page">
      <button className="detail-back" onClick={onBack}>← Projects</button>

      <div className="detail-header">
        {project.thumb && (
          <figure className="detail-cover-wrap">
            <img className="detail-cover" src={project.thumb} alt={project.title} />
            {project.credit && (
              <figcaption className="detail-credit">
                {project.creditLink
                  ? <a href={project.creditLink} target="_blank" rel="noreferrer">{project.credit}</a>
                  : project.credit}
              </figcaption>
            )}
          </figure>
        )}
        <div className="detail-meta">
          <h1 className="detail-title">{project.title}</h1>
          <p className="detail-label">{project.label}</p>
          {project.tags?.length > 0 && (
            <div className="tag-row">
              {project.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
            </div>
          )}
          {project.link && (
            <a className="detail-external" href={project.link} target="_blank" rel="noreferrer">
              View Project ↗
            </a>
          )}
        </div>
      </div>

      <div className="detail-content">
        {loading && <p className="detail-status">Loading…</p>}
        {error   && <p className="detail-status">{project.description}</p>}
        {project.pdf && !loading && !error && (
          <div className="detail-pdf-wrap">
            <iframe
              className="detail-pdf"
              src={project.pdf}
              title={`${project.title} PDF`}
            />
          </div>
        )}
        {content && (
          <Markdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
            {content}
          </Markdown>
        )}
      </div>
    </div>
  );
}
