'use client'

import { useMemo, useState, useEffect, useRef } from 'react'
import { Chess, type Square, type Move } from 'chess.js'
import { lessons, type Lesson } from '@/src/config/chess-lessons'
import { siteConfig } from '@/src/config/siteConfig'
import { ChessboardGrid } from '../chessboard-grid'
import { ChessPiece } from '../chess-piece'
import { MotionReveal } from '../motion-reveal'

type Note = { heading: string; text: string }
function coachNote(lesson: Lesson, move: Move, revealed: boolean): Note {
  if (move.san === lesson.line[0]) return {
    heading: revealed ? 'The recommended move · ' + move.san : lesson.completion,
    text: lesson.explanation
  }
  const alternative = lesson.alternatives[move.san]
  return { heading: move.san + (alternative ? ' · A useful alternative' : ' · Try another approach'), text: alternative || lesson.retry }
}

function Exercise({lesson, number, complete, next}: {lesson: Lesson; number: string; complete: () => void; next: () => void}) {
  const [move, setMove] = useState<Move | null>(null)
  const [selected, setSelected] = useState<Square | null>(null)
  const [hint, setHint] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [notice, setNotice] = useState('')
  const game = useMemo(() => new Chess(move?.after || lesson.fen), [move, lesson])
  const legalMoves = selected ? game.moves({square:selected,verbose:true}).map(m=>m.to) : []
  const solved = move?.san === lesson.line[0]
  function reset() {
    setMove(null)
    setSelected(null)
    setRevealed(false)
    setHint(0)
    setNotice('')
  }
  function play(played: Move, show = false) {
    setMove(played)
    setSelected(null)
    setNotice('')
    setRevealed(show)
    if (!show && played.san === lesson.line[0]) complete()
  }
  function moveTo(square: Square) {
    if (move) return
    if (selected && legalMoves.includes(square)) {
      play(new Chess(lesson.fen).move({from:selected,to:square}))
    } else if (game.get(square)?.color === lesson.side) {
      setSelected(square === selected ? null : square)
      setNotice('')
    } else {
      setNotice(selected ? 'That destination is unavailable. Choose a marked square or select another white piece.' : 'Start by selecting a white piece.')
    }
  }
  const note = move ? coachNote(lesson, move, revealed) : {
    heading: hint ? 'Hint ' + hint + ' of ' + lesson.hints.length : 'Read the position',
    text: hint ? lesson.hints[hint-1] : lesson.question
  }
  return <div className="lesson-studio">
    <div className="lesson-status"><span>Study {number} / 03</span><strong>{move ? move.san + (revealed ? ' · Solution shown' : solved ? ' · Completed' : ' · Move played') : selected ? selected + ' selected' : 'White to move'}</strong></div>
    <div className="study-board"><ChessboardGrid game={game} selected={selected} lastMove={move ? [move.from,move.to] : null} legalMoves={legalMoves} moveTo={moveTo}/>
      <div aria-hidden="true" className="file-letters">{'abcdefgh'.split('').map(f=><span key={f}>{f}</span>)}</div>
      <div aria-hidden="true" className="rank-numbers">{'87654321'.split('').map(r=><span key={r}>{r}</span>)}</div>
    </div>
    <div aria-live="polite" aria-atomic="true" className={'lesson-note' + (solved ? ' solved-note' : '')}><div key={note.heading}><small>Coach’s note</small><h4>{note.heading}</h4><p>{note.text}</p>{notice && <p>{notice}</p>}{solved && <p><strong>Remember </strong>{lesson.takeaway}</p>}</div></div>
    <div className="study-controls">
      <button disabled={!!move || hint === lesson.hints.length} onClick={()=>{setHint(hint+1);setNotice('')}}>Hint {hint}/{lesson.hints.length}</button>
      <button disabled={!!solved} onClick={()=>play(new Chess(lesson.fen).move(lesson.line[0]),true)}>Reveal solution</button>
      <button disabled={!move} onClick={reset}>Undo</button><button onClick={reset}>Restart</button>
      {solved && <button onClick={next}>{number === '03' ? 'Return to foundations' : 'Next lesson'}</button>}
    </div>
  </div>
}

export function LessonPreview() {
  const [active, setActive] = useState(0)
  const [completed, setCompleted] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting))
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])
  const lesson = lessons[active]
  return <section ref={sectionRef} data-visible={inView} id="lesson-preview" aria-labelledby="lesson-heading" className="lesson-preview section-pad">
    <div className="site-wrap">
      <div className="lesson-spread">
        <MotionReveal className="lesson-editorial"><p className="section-label">Your first lesson starts here</p>
          <h2 id="lesson-heading" className="section-title">Think beyond<br/><em>the next move.</em></h2>
          <p className="lesson-intro">Every move has a purpose. Explore a short coaching session and discover how the right guidance can change the way you see the board.</p>
          <div className="lesson-choices" role="group" aria-label="Choose a lesson">{lessons.map((item,i)=><button key={item.title} aria-pressed={active===i} onClick={()=>setActive(i)}>
            <i>0{i+1}</i><span><strong>{item.title}</strong><small>{item.level} · {item.topic}</small></span><ChessPiece piece={{color: 'w',type: (['n','r','k'] as const)[i]}}/>{completed.includes(i) && <b aria-label="Completed">✓</b>}
          </button>)}</div>
          <p className="lesson-progress" aria-live="polite">{completed.length} of 3 lessons completed</p>
          <div className="lesson-objective"><small>Learning objective</small><p>{lesson.objective}</p></div>
        </MotionReveal>
        <Exercise key={active} lesson={lesson} number={'0'+(active+1)} complete={()=>setCompleted(prev=>prev.includes(active)?prev:[...prev,active])} next={()=>setActive((active+1)%lessons.length)}/>
      </div>
      <div className="lesson-invitation"><div><h3>Enjoyed your first lesson?</h3><p>Take the next step with coaching designed around your goals, experience and playing style.</p></div>
      <div><a href="#booking" className="gold-button">Explore Personal Coaching</a><a href={siteConfig.coach.whatsappUrl} className="outline-button" target="_blank" rel="noreferrer">Enquire on WhatsApp</a></div></div>
    </div>
  </section>
}
