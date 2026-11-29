'use client'

import { Chess, type Square } from 'chess.js'
import { useMemo, useState } from 'react'

import { ChessboardGrid } from './chessboard-grid'
const pieceNames: Record<string, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }


export function MiniChessBoard() {
  const [game, setGame] = useState(() => new Chess())
  const [selected, setSelected] = useState<Square | null>(null)
  const [lastMove, setLastMove] = useState<[Square, Square] | null>(null)
  const [message, setMessage] = useState('Select a white piece to explore its legal moves.')
  const legalMoves = useMemo(() => selected ? game.moves({ square: selected, verbose: true }).map((move) => move.to) : [], [game, selected])

  function moveTo(square: Square) {
    if (game.isGameOver()) return
    if (selected && legalMoves.includes(square)) {
      const nextGame = new Chess()
      for (const previous of game.history()) nextGame.move(previous)
      const move = nextGame.move({ from: selected, to: square, promotion: 'q' })
      if (move) {
        setGame(nextGame)
        setSelected(null)
        setLastMove([move.from, move.to])
        setMessage(nextGame.isCheckmate() ? 'Checkmate.' : nextGame.isDraw() ? 'Draw. Reset to play again.' : `${move.color === 'w' ? 'White' : 'Black'} played ${move.san}. ${nextGame.isCheck() ? 'Check.' : nextGame.turn() === 'w' ? 'White to move.' : 'Black to move.'}`)
        return
      }
    }

    const piece = game.get(square)
    if (piece && piece.color === game.turn()) {
      setSelected(square)
      setMessage(`${piece.color === 'w' ? 'White' : 'Black'} ${pieceNames[piece.type]} selected. Choose a highlighted legal move.`)
      return
    }

    setSelected(null)
    setMessage('That square is not a legal move. Select a piece or a highlighted square.')
  }

  function resetBoard() {
    setGame(new Chess())
    setSelected(null)
    setLastMove(null)
    setMessage('New game. Select a white piece to explore its legal moves.')
  }

  return (
    <div className="mini-board-wrap">
      <div className="mini-board-heading"><p className="mini-board-title">A move to explore</p><button type="button" className="mini-board-reset" onClick={resetBoard}>Reset</button></div>
      <ChessboardGrid {...{game, selected, lastMove, legalMoves, moveTo}} />
      <p aria-live="polite" className="mini-board-message">{message}</p>
    </div>
  )
}
