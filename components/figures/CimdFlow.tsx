'use client'
import { Panel } from '@/components/Panel'
import { useScrollyStep } from '@/components/Scrolly'

/** Sequence diagram for the CIMD article's step-by-step section. */

const LANES = [
  { x: 64, label: 'Claude Code' },
  { x: 210, label: 'auth server' },
  { x: 356, label: 'claude.ai' },
] as const

type Lane = 0 | 1 | 2
type Message = { step: number; from: Lane; to: Lane; y: number; label: string }
type Note = { step: number; y: number; label: string }

const MESSAGES: Message[] = [
  { step: 0, from: 0, to: 1, y: 84, label: 'GET /.well-known/…' },
  { step: 0, from: 1, to: 0, y: 116, label: 'cimd supported: true' },
  { step: 1, from: 0, to: 1, y: 170, label: '/authorize?client_id=URL' },
  { step: 2, from: 1, to: 2, y: 224, label: 'GET client_id URL' },
  { step: 2, from: 2, to: 1, y: 256, label: 'metadata JSON' },
  { step: 4, from: 0, to: 1, y: 392, label: 'POST /token + verifier' },
  { step: 4, from: 1, to: 0, y: 424, label: 'access + refresh token' },
]

const NOTES: Note[] = [
  { step: 2, y: 290, label: 'id ✓  redirect ✓  public ✓' },
  { step: 3, y: 342, label: 'Consent: Claude Code (claude.ai)' },
]

const CAPTIONS = [
  '1 · The client reads the server’s metadata',
  '2 · The browser goes to /authorize with the URL',
  '3 · The server fetches the document and checks it',
  '4 · The user sees the name and the hostname',
  '5 · Code + verifier become tokens',
]

const CHAR_WIDTH = 7.3
const HEIGHT = 448

function stateFor(step: number, active: number | null) {
  if (active === null || step < active) return 'done'
  return step === active ? 'active' : 'todo'
}

function Label({ x, y, text }: { x: number; y: number; text: string }) {
  const width = text.length * CHAR_WIDTH + 14
  return (
    <g className="vz-seq-label">
      <rect x={x - width / 2} y={y - 11} width={width} height={22} rx={3} />
      <text x={x} y={y + 4} textAnchor="middle">
        {text}
      </text>
    </g>
  )
}

export function CimdFlow() {
  const active = useScrollyStep()
  const caption = active === null ? 'The whole flow' : CAPTIONS[active]

  return (
    <Panel title="The flow" tone="bubblegum" bodyClassName="p-0!">
      <svg
        viewBox={`0 0 420 ${HEIGHT}`}
        className="vz-seq block w-full"
        role="img"
        aria-label="Sequence diagram: Claude Code, the authorization server, and claude.ai, across the five steps."
      >
        {LANES.map((lane) => (
          <g key={lane.label}>
            <line
              className="vz-seq-lifeline"
              x1={lane.x}
              x2={lane.x}
              y1={44}
              y2={HEIGHT - 8}
            />
            <rect
              className="vz-seq-actor"
              x={lane.x - 56}
              y={10}
              width={112}
              height={32}
              rx={6}
            />
            <text
              className="vz-seq-actor-text"
              x={lane.x}
              y={31}
              textAnchor="middle"
            >
              {lane.label}
            </text>
          </g>
        ))}
        {MESSAGES.map((m) => {
          const x1 = LANES[m.from].x
          const x2 = LANES[m.to].x
          const dir = Math.sign(x2 - x1)
          return (
            <g
              key={`${m.step}-${m.y}`}
              className="vz-seq-step"
              data-state={stateFor(m.step, active)}
            >
              <line
                className="vz-seq-arrow"
                x1={x1}
                x2={x2 - dir * 4}
                y1={m.y}
                y2={m.y}
              />
              <path
                className="vz-seq-head"
                d={`M ${x2} ${m.y} l ${-dir * 9} -5 v 10 z`}
              />
              <Label x={(x1 + x2) / 2} y={m.y - 14} text={m.label} />
            </g>
          )
        })}
        {NOTES.map((n) => (
          <g
            key={n.label}
            className="vz-seq-step"
            data-state={stateFor(n.step, active)}
          >
            <Label x={LANES[1].x} y={n.y} text={n.label} />
          </g>
        ))}
      </svg>
      <p className="vz-seq-caption">{caption}</p>
    </Panel>
  )
}
