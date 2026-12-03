import { BLOGS } from '../blogs'
import { SOCIAL } from '../social'

const linkedin = SOCIAL.find((x) => x.name === 'LinkedIn').url
const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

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
            <div className="blogs">
              {BLOGS.map((b) => (
                <article className="post" key={b.url}>
                  {b.image && <img src={b.image} alt="" loading="lazy" />}
                  <span>{fmt(b.date)}</span>
                  <h3>{b.title}</h3>
                  <p>{b.excerpt}</p>
                  <a href={b.url} target="_blank" rel="noopener noreferrer">Read on LinkedIn <span aria-hidden="true">→</span></a>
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
