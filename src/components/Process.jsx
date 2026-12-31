import { useState } from 'react';

const STEPS = [
  {
    n: '01',
    title: 'Share the job',
    text: 'Send a drawing, sample, photo, or measured sketch with material and quantity.',
    extra: 'WhatsApp photos of the worn part, a hand sketch, or a PDF drawing. Mention size, material, and how many pieces you need.',
  },
  {
    n: '02',
    title: 'Get a quote',
    text: 'We confirm the process, size, and timeline during workshop hours.',
    extra: 'The job is reviewed with 25 years of maintenance-line experience, so the quote matches how the part actually sits in the machine.',
  },
  {
    n: '03',
    title: 'Machine and inspect',
    text: 'Parts are machined in-house and checked with micrometer or vernier.',
    extra: 'Turning, drilling, grinding, or fabrication stays in one workshop. Critical sizes are checked before the job is packed.',
  },
  {
    n: '04',
    title: 'Ready to fit',
    text: 'Finished parts are handed over with the critical sizes confirmed.',
    extra: 'You receive a part ready for fitment, with the important diameters, keyway, or ground faces confirmed.',
  },
];

export default function Process({ intro }) {
  const [open, setOpen] = useState(null);

  return (
    <section id="process" className="process-strip" aria-label="How a job is handled">
      <div className="container">
        <div className="process-head reveal">
          <span className="section-tag">How We Work</span>
          <h2>From sample to ready-to-fit part</h2>
          {intro && <p>{intro}</p>}
        </div>
        <ol className="process-grid">
          {STEPS.map((step, idx) => {
            const expanded = open === idx;
            return (
              <li
                key={step.n}
                className={`process-card reveal${expanded ? ' is-open' : ''}`}
              >
                <button
                  type="button"
                  className="process-toggle"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : idx)}
                >
                  <span className="process-index">{step.n}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <span className="process-extra">{step.extra}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
