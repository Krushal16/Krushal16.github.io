import { useRef } from 'react'
import { useScrollProgressVar } from '../hooks/motion.js'
import { Section } from '../components/ui.jsx'

const STATEMENT =
  "I'm an AI/ML developer in Ottawa. I've completed the course and capstone projects of Lambton College's postgraduate AI/ML program, and before that I spent a year as an AI/ML intern in Surat, India, cleaning data and testing regression and classification models. I build projects end to end, and I judge models by more than their accuracy."

const PRINCIPLES = [
  {
    title: 'End to end',
    body: 'Data cleaning, modelling, evaluation, then something people can use. JobShield and the news classifier run as live Streamlit apps; the Sentinel agent drafts alerts that a person approves.',
  },
  {
    title: 'Evaluation beyond accuracy',
    body: 'F1, PR-AUC, cross-validation, thresholds tied to real costs, and error analysis. JobShield was also tested on 2026 scams to see how far it drifts from its 2014 training data.',
  },
  {
    title: 'LLMs and agents',
    body: 'Most of my recent work is with language models: a tool-using agent with RAG over official guides, retrieval with page-level citations, and language models built from scratch in PyTorch.',
  },
]

export default function About() {
  const textRef = useRef(null)
  useScrollProgressVar(textRef, { start: 0.9, end: 0.55 })
  const words = STATEMENT.split(' ')

  return (
    <Section id="about" label="About" className="py-24 md:py-36">
      <div className="grid gap-y-16 lg:grid-cols-12">
        <p
          ref={textRef}
          className="statement lg:col-span-11"
          style={{ '--n': words.length }}
        >
          {words.map((word, i) => (
            <span key={i} className="statement-word" style={{ '--i': i }}>
              {word}{' '}
            </span>
          ))}
        </p>

        <ul className="grid gap-10 border-t border-line pt-12 md:grid-cols-3 md:gap-8 lg:col-span-12">
          {PRINCIPLES.map((p) => (
            <li key={p.title}>
              <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-fog">{p.title}</h3>
              <p className="mt-3 max-w-[36ch] text-[16px] leading-[1.65] text-ash">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
