
import { useEffect, useRef, useState } from 'react'
import { useIntent } from '../intent'
import { Link } from 'react-router-dom'
import { FORMS, FORM_NOTICES, SITE_SUBMISSION_FORMS } from '../formData'

const TABS = [
  ['site', 'I have a site'],
  ['find', 'I need a site'],
  ['invest', 'I want to invest'],
  ['fleet', 'I operate a fleet'],
  ['supply', 'I supply chargers'],
  ['deliver', 'I deliver projects'],
]
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT
const PREVIEW_NOTE = 'Preview form: it validates but is not yet connected to the EVOutreach CRM, so nothing is sent.'

export default function Contact() {
  const { intent, ver, setIntent } = useIntent()
  const formRef = useRef(null)
  const [status, setStatus] = useState({ cls: 'status', text: PREVIEW_NOTE })
  const d = FORMS[intent]

  useEffect(() => { setStatus({ cls: 'status', text: PREVIEW_NOTE }) }, [ver])

  const onSubmit = (e) => {
    e.preventDefault()
    let bad = null
    Array.prototype.slice.call(formRef.current.querySelectorAll('input,select')).forEach((el) => {
      const empty = el.type === 'checkbox' ? !el.checked : !el.value.trim()
      if (empty && !bad && (el.required || el.id.slice(-7) === 'contact')) bad = el
    })
    if (bad) {
      setStatus({ cls: 'status', text: 'Please complete the highlighted field first.' })
      bad.focus()
      return
    }
    if (!FORM_ENDPOINT) {
      setStatus({ cls: 'status ok', text: 'Form is complete. This preview does not send data yet; connect it to your CRM before launch.' })
      return
    }
    const data = { intent, consent_wording_version: FORM_NOTICES.version }
    Array.prototype.slice.call(formRef.current.querySelectorAll('input,select')).forEach((el) => {
      data[el.id.replace('f-' + intent + '-', '')] = el.type === 'checkbox' ? el.checked : el.value
    })
    fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then((r) => {
        if (!r.ok) throw new Error(r.status)
        setStatus({ cls: 'status ok', text: 'Thanks, your enquiry has been sent.' })
      })
      .catch(() => setStatus({ cls: 'status', text: 'Could not send your enquiry. Please try again.' }))
  }

  return (
    <>
      <div className="contact band" id="contact">
        <section className="wrap">
          <div className="sec-head" style={{ marginBottom: "0" }}>
            <p className="eyebrow">Partner / contact</p>
            <h2>The future of EV infrastructure will be built on better decisions.</h2>
            <p className="lead">Choose what brings you here and we will route your enquiry to the right team.</p>
            <p className="lead contact-details">
              <a href="tel:+919711151358">+91 9711151358</a>
              <span aria-hidden="true"> · </span>
              <a href="mailto:evoutreach.tbo@gmail.com">evoutreach.tbo@gmail.com</a>
            </p>
          </div>
          <div className="intents" role="tablist" aria-label="Choose your intent">
            {TABS.map(([k, label]) => (
              <button key={k} className="intent" role="tab" data-k={k} type="button" aria-selected={intent === k} onClick={() => setIntent(k)}>{label}</button>
            ))}
          </div>
          <div className="form-card" role="tabpanel">
            <h3 id="fTitle">{d.t}</h3>
            <p className="fsub" id="fSub">{d.s}</p>
            <form className="f" id="enq" noValidate ref={formRef} onSubmit={onSubmit} key={intent + ver}>
              {d.f.map((f) => {
                const id = 'f-' + intent + '-' + f[0]
                const full = f[3] ? ' full' : ''
                if (f[2] === 'chk') {
                  return (
                    <div className="fld full" key={id}>
                      <label className="check" htmlFor={id}><input type="checkbox" id={id} required /><span>{f[1]}</span></label>
                    </div>
                  )
                }
                return (
                  <div className={'fld' + full} key={id}>
                    <label htmlFor={id}>{f[1]}</label>
                    {f[2] === 'sel' ? (
                      <select id={id} required>
                        <option value="">Select</option>
                        {f[4].map((o) => <option key={o}>{o}</option>)}
                      </select>
                    ) : (
                      <input id={id} type="text" autoComplete="off" />
                    )}
                  </div>
                )
              })}
              {SITE_SUBMISSION_FORMS.includes(intent) && (
                <div className="fld full">
                  <p className="form-note" id={'f-' + intent + '-share-note'}>{FORM_NOTICES.shareNotice}</p>
                  <label className="check" htmlFor={'f-' + intent + '-share_partners'}>
                    <input type="checkbox" id={'f-' + intent + '-share_partners'} aria-describedby={'f-' + intent + '-share-note'} />
                    <span>{FORM_NOTICES.share}</span>
                  </label>
                </div>
              )}
              <div className="fld full">
                <label className="check" htmlFor={'f-' + intent + '-marketing'}>
                  <input type="checkbox" id={'f-' + intent + '-marketing'} />
                  <span>{FORM_NOTICES.marketing}</span>
                </label>
              </div>
              <p className="form-note full">{FORM_NOTICES.privacy} <Link to="/legal/privacy-policy">Privacy Policy</Link>.</p>
              <div className="f-foot">
                <button className="btn btn-primary" type="submit">Send enquiry</button>
                <p className={status.cls} id="st" role="status">{status.text}</p>
              </div>
            </form>
          </div>
        </section>
      </div>
    </>
  )
}
