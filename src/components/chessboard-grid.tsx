import type { Chess, Square } from 'chess.js'
import { ChessPiece } from './chess-piece'
const pieceNames: Record<string,string> = { p:'pawn', n:'knight', b:'bishop', r:'rook', q:'queen', k:'king' }
interface Props {
  game: Chess
  selected: Square | null
  lastMove: [Square,Square] | null
  legalMoves: Square[]
  moveTo: (square: Square) => void
}
export function ChessboardGrid({game, selected, lastMove, legalMoves, moveTo}: Props) {
  return (      <div className="mini-board" role="group" aria-label="Interactive chessboard with legal move highlighting">
        {Array.from({ length: 64 }, (_, index) => {
          const row = Math.floor(index / 8)
          const column = index % 8
          const square = `${String.fromCharCode(97 + column)}${8 - row}` as Square
          const piece = game.get(square)
          const isSelected = selected === square
          const isLegal = legalMoves.includes(square)
          const isLastMove = Boolean(lastMove?.includes(square))
          const color = piece?.color === 'w' ? 'White' : piece ? 'Black' : ''
          const name = piece ? `${color} ${pieceNames[piece.type]}` : 'Empty'
          return <button key={square} type="button" aria-label={`${name}, ${square}${isSelected ? ', selected' : ''}${isLegal ? ', legal move' : ''}`} aria-pressed={isSelected} onClick={() => moveTo(square)} className={`mini-square ${(row + column) % 2 === 0 ? 'mini-square-light' : 'mini-square-dark'} ${isSelected ? 'mini-square-selected' : ''} ${isLegal ? 'mini-square-legal' : ''} ${isLastMove ? 'mini-square-last' : ''}`}>
            {piece && <ChessPiece piece={piece} />}
          </button>
        })}
      </div>
  )
}
