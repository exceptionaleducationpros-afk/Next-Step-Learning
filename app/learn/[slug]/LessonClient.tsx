"use client";
import Link from "next/link";
import { useState } from "react";
import { lessons } from "./lessons";

export default function LessonClient({slug}:{slug:string}){
 const lesson=lessons[slug]; const [choice,setChoice]=useState<number|null>(null); const [submitted,setSubmitted]=useState(false); const [answers,setAnswers]=useState<Record<number,string>>({}); const [checked,setChecked]=useState<Record<number,boolean>>({});
 if(!lesson)return <main id="main" className="container"><h1>Lesson not found</h1><Link href="/learn">Return to the Learning Library</Link></main>;
 return <main id="main" className="container narrow"><Link href="/learn">← Back to Learning Library</Link><p className="eyebrow">{lesson.subject} · Interactive lesson</p><h1>{lesson.title}</h1><div className="card"><p><strong>{lesson.goal}</strong></p><p>{lesson.intro}</p></div>
 <section className="section-title"><h2>Learn and see an example</h2><ol className="card">{lesson.steps.map(s=><li key={s} style={{padding:"7px 0"}}>{s}</li>)}</ol></section>
 <section className="section-title"><h2>Try it with support</h2><div className="card"><p><strong>{lesson.question}</strong></p>{lesson.options.map((o,i)=><label key={o} style={{display:"flex",gap:10,alignItems:"flex-start",padding:"7px 0",fontWeight:500}}><input type="radio" name={slug+"-choice"} checked={choice===i} onChange={()=>{setChoice(i);setSubmitted(false);}}/><span>{o}</span></label>)}<button type="button" onClick={()=>setSubmitted(true)} style={{marginTop:12}}>Check response</button>{submitted&&<p className={choice===lesson.correct?"success":"notice"} role="status">{choice===lesson.correct?"That’s right! ":"Not quite yet. "}{lesson.explain}</p>}</div></section>
 {lesson.practice&&<section className="section-title"><h2>Try it independently</h2>{lesson.practice.map((p,i)=><div className="card" key={p.prompt} style={{marginTop:14}}><p><strong>{p.prompt}</strong></p><label htmlFor={"answer-"+i}>Your answer</label><input id={"answer-"+i} value={answers[i]||""} onChange={e=>setAnswers(a=>({...a,[i]:e.target.value}))}/><p className="small muted">Need a hint? {p.hint}</p><button type="button" onClick={()=>setChecked(c=>({...c,[i]:true}))}>Check answer</button>{checked[i]&&<p className={answers[i]?.trim().toLowerCase()===p.answer.toLowerCase()?"success":"notice"} role="status">{answers[i]?.trim().toLowerCase()===p.answer.toLowerCase()?"Correct!":"Check your steps and try again."}</p>}</div>)}</section>}
 <div className="actions"><button type="button" className="button secondary" onClick={()=>window.print()}>Print lesson</button><Link className="button" href="/learn">Choose another lesson</Link></div>
 </main>;
}
