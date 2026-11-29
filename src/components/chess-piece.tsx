import type { Piece } from 'chess.js'

const bodies = {
  p: 'M18 43 Q24 40 24 29 C13 23 18 10 25 10 C34 10 38 22 29 29 Q29 39 35 43 Z',
  n: 'M13 43 Q24 36 24 26 L17 30 Q12 32 10 27 L19 15 L21 7 L25 12 L30 6 Q42 18 38 43 Z',
  b: 'M16 43 Q24 35 22 32 Q10 26 22 13 L27 7 L30 13 Q41 26 30 32 Q29 38 36 43 Z',
  r: 'M15 43 L18 23 L13 19 L13 9 H19 V14 H23 V9 H29 V14 H33 V9 H39 V19 L34 23 L36 43 Z',
  q: 'M18 43 Q24 36 20 29 L12 14 L21 21 L26 9 L31 21 L40 14 L33 30 Q28 36 35 43 Z',
  k: 'M17 43 Q23 36 21 31 Q12 25 17 19 Q21 16 24 19 V14 H20 V10 H24 V5 H28 V10 H32 V14 H28 V19 Q33 16 36 20 Q40 25 31 31 Q29 36 36 43 Z'
}

export function ChessPiece({ piece }: { piece: Piece }) {
  return <svg aria-hidden="true" className={'piece-drawing piece-' + piece.color} viewBox="0 0 52 54" strokeWidth="1.7" strokeLinejoin="round">
    <path d={bodies[piece.type]} /><path d="M16 42 H36 L39 47 H13 Z M12 47 H40 V50 H12 Z" />
    {piece.type === 'n' && <circle cx="22" cy="19" r="1.3" className="piece-detail" />}
    {piece.type === 'b' && <path d="M29 14l-6 10" fill="none" />}
  </svg>
}
