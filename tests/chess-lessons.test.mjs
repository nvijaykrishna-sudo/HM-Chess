import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Chess, validateFen } from 'chess.js'
import { lessons } from '../src/config/chess-lessons.ts'

for (const lesson of lessons) {
  test(lesson.title + ' has a legal position, recommendation, replies and alternatives', () => {
    assert.equal(validateFen(lesson.fen).ok, true)
    const game = new Chess(lesson.fen)
    assert.equal(game.turn(), lesson.side)
    for (const san of Object.keys(lesson.alternatives)) assert.ok(game.moves().includes(san))
    for (const san of lesson.line) assert.equal(game.move(san).san, san)
    while (game.undo()) {}
    assert.equal(game.fen(), lesson.fen)
  })
}

test('the composed tactic has exactly one mate in one', () => {
  const game = new Chess(lessons[1].fen)
  assert.deepEqual(game.moves().filter(san => san.endsWith('#')), ['Re8#'])
  game.move('Re8#')
  assert.ok(game.isCheckmate())
})

test('opening positions arise from play and teach the stated ideas', () => {
  const opening = new Chess()
  opening.move('e4')
  opening.move('e5')
  assert.equal(opening.fen(), lessons[0].fen)
  opening.move('Nf3')
  assert.ok(opening.attackers('e5','w').includes('f3'))
  for (const san of ['Nc6','Bc4','Bc5']) opening.move(san)
  assert.equal(opening.fen(), lessons[2].fen)
  opening.move('O-O')
  assert.equal(opening.get('g1').type,'k')
  assert.equal(opening.get('f1').type,'r')
})
