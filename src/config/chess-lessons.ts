export interface Lesson {
  title: string
  level: string
  topic: string
  objective: string
  question: string
  fen: string
  side: 'w' | 'b'
  line: string[]
  alternatives: Record<string, string>
  hints: string[]
  explanation: string
  retry: string
  takeaway: string
  completion: string
}

export const lessons: Lesson[] = [
  {
    title: 'The Foundations', level: 'Beginner', topic: 'Develop with purpose',
    objective: 'After 1.e4 e5, bring a knight into play with a direct threat against the centre.',
    question: 'Which knight can develop and attack the e5 pawn in one move?',
    fen: 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2', side: 'w',
    line: ['Nf3', 'Nc6'],
    alternatives: { Nc3: 'Your knight supports e4 and controls d5. Try developing the other knight with a threat to e5.', Bc4: 'The bishop takes an active diagonal toward f7. Can a knight develop with an immediate attack on e5?', d4: 'Your pawn challenges e5 directly. Try creating that pressure while bringing a piece off the back rank.' },
    hints: ['Look at the pieces still on their starting squares.', 'Trace the g1 knight’s L-shaped jumps. From which destination would it attack e5?'],
    explanation: 'Nf3 brings the king’s knight into play and attacks e5. Black can answer with Nc6, developing a knight that defends the pawn.',
    retry: 'Compare that move with a knight move that attacks e5. Think about both the squares you gain and the threat Black must consider.',
    takeaway: 'Look for opening moves that develop a piece and do a second job.',
    completion: 'One move, two jobs.'
  },
  {
    title: 'Tactical Vision', level: 'Intermediate', topic: 'Find the opportunity',
    objective: 'In this composed exercise, use the open e-file and the pawns around Black’s king to find mate in one.',
    question: 'Can you find the strongest move?',
    fen: '6k1/r4ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1', side: 'w',
    line: ['Re8#'], alternatives: {},
    hints: ['Inspect f7, g7 and h7. Where could the king escape if checked along the back rank?', 'The e-file is clear. How far can your rook travel to control the eighth rank?'],
    explanation: 'Re8 is checkmate. The rook covers f8 and h8. Black’s own pawns block the exits on the seventh rank, and the rook on a7 cannot capture the checking rook or block the check.',
    retry: 'Black’s rook is away from the back rank. Undo and look for a check that takes away every king move.',
    takeaway: 'Before calculating a long attack, count the king’s escape squares.',
    completion: 'The back rank tells the story.'
  },
  {
    title: 'Strategic Thinking', level: 'Intermediate–advanced', topic: 'Secure the king',
    objective: 'Both bishops point toward the enemy kingside. Improve king safety before committing to an attack.',
    question: 'Can you shelter your king and activate a rook in the same move?',
    fen: 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4', side: 'w',
    line: ['O-O', 'Nf6', 'd3'],
    alternatives: { d3: 'Your pawn reinforces e4 and opens the c1 bishop’s diagonal. What would immediately secure your king?', Nc3: 'You develop the queen’s knight and protect e4. Consider the king on e1 before adding more pressure.' },
    hints: ['Inspect the squares between your king and the h1 rook.', 'Select the king. Castling moves it two squares toward the rook.'],
    explanation: 'Castling shelters the king on g1 and brings the rook to f1. Black can develop with Nf6, attacking e4. White can then support the pawn with d3.',
    retry: 'Imagine the e-file opening. Undo and find the move that takes the king off that file while improving the h1 rook.',
    takeaway: 'A safe king gives your other pieces more freedom to act.',
    completion: 'Safety first, then activity.'
  }
]
