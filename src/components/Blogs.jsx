import { BLOGS } from '../blogs'
import { SOCIAL } from '../social'

const linkedin = SOCIAL.find((x) => x.name === 'LinkedIn').url
export default function Blogs() {
  return (
    <>
      {/* BLOGS */}
      <section id="blogs">
        <div className="wrap">
          <div className="sec-head">
            <p className="eyebrow">Blogs</p>
            <h2>Latest updates from EVOutreach.</h2>
            <p className="lead">Posts and perspectives on EV charging infrastructure, shared first on our LinkedIn page.</p>
          </div>
          {BLOGS.length ? (
            <div className="blog-list">
              {BLOGS.map((b, index) => (
                <article className="post blog-article" key={b.title}>
                  <span className="blog-number">Article {index + 1}</span>
                  <h3>{b.title}</h3>
                  <p className="blog-intro">{b.excerpt}</p>
                  {b.sections.map((section) => (
                    <div className="blog-section" key={section.heading}>
                      <h4>{section.heading}</h4>
                      {section.paragraphs.map((paragraph, paragraphIndex) => (
                        <p key={paragraphIndex}>{paragraph}</p>
                      ))}
                      {section.bullets && (
                        <ul>
                          {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                        </ul>
                      )}
                      {section.closing && <p className="blog-closing">{section.closing}</p>}
                      {section.cta && <p className="blog-cta">{section.cta}</p>}
                    </div>
                  ))}
                  <a href={b.url} target="_blank" rel="noopener noreferrer">Follow EVOutreach on LinkedIn <span aria-hidden="true">→</span></a>
                </article>
              ))}
            </div>
          ) : (
            <div className="post empty">
              <h3>Our posts are on LinkedIn</h3>
              <p>Articles will appear here shortly. Follow EVOutreach on LinkedIn to read them as they are published.</p>
              <a className="btn btn-primary" href={linkedin} target="_blank" rel="noopener noreferrer">Follow on LinkedIn</a>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
