"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

const lessons = [
 {slug:"solving-two-step-equations",title:"Solving Two-Step Equations",subject:"Math",description:"Learn how to undo operations in a balanced equation, one step at a time.",grades:"Grades 7–8",minutes:12,ready:true},
 {slug:"arithmetic-sequences",title:"Arithmetic Sequences",subject:"Math",description:"Recognize a pattern, find the common difference, and predict the next term.",grades:"Grades 9–12",minutes:10,ready:true},
 {slug:"finding-the-main-idea",title:"Finding the Main Idea",subject:"Reading",description:"Identify what a passage is mostly about and how details support that idea.",grades:"Grades 7–12",minutes:10,ready:true},
 {slug:"building-a-clear-paragraph",title:"Building a Clear Paragraph",subject:"Writing",description:"Organize a main point, supporting details, and a closing sentence.",grades:"Grades 7–12",minutes:10,ready:true},
 {slug:"understanding-food-chains",title:"Understanding Food Chains",subject:"Science",description:"Explore how energy moves from one living thing to another.",grades:"Grades 7–8",minutes:10,ready:true},
 {slug:"cell-organelles",title:"Cell Organelles",subject:"Science",description:"Connect cell structures to their roles and consider what happens when one stops working.",grades:"Grades 9–12",minutes:12,ready:true},
 {slug:"cause-and-effect",title:"Understanding Cause and Effect",subject:"Social Studies",description:"Connect events with the reasons they happened and the results they created.",grades:"Grades 7–12",minutes:10,ready:true},
 {slug:"breaking-down-assignment-directions",title:"Breaking Down Assignment Directions",subject:"Learning Strategies",description:"Turn a long set of directions into clear, manageable actions.",grades:"Grades 7–12",minutes:8,ready:false},
 {slug:"study-strategies",title:"Study Strategies",subject:"Learning Strategies",description:"Choose a small learning goal and plan a practical next step.",grades:"Grades 7–12",minutes:8,ready:true}
];
const subjects=["All","Math","Reading","Writing","Science","Social Studies","Learning Strategies"];
const grades=["All","Grades 7–8","Grades 9–12"];
export default function LearnPage(){
 const [query,setQuery]=useState(""); const [subject,setSubject]=useState("All"); const [grade,setGrade]=useState("All");
 const filtered=useMemo(()=>lessons.filter(l=>(subject==="All"||l.subject===subject)&&(grade==="All"||l.grades===grade||l.grades==="Grades 7–12")&&(l.title+" "+l.description+" "+l.subject).toLowerCase().includes(query.toLowerCase())),[query,subject,grade]);
 function clear(){setQuery("");setSubject("All");setGrade("All");}
 return <main id="main" className="container"><p className="eyebrow">Your Learning Library</p><h1>What do you want to understand today?</h1><p>Pick a subject. Find a starting point. Take it one step at a time.</p>
 <div className="form-grid" style={{marginTop:24,alignItems:"end"}}><div className="full"><label htmlFor="lesson-search">Search topics or skills</label><input id="lesson-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search topics or skills"/></div><div><label htmlFor="subject-filter">Subject</label><select id="subject-filter" value={subject} onChange={e=>setSubject(e.target.value)}>{subjects.map(s=><option key={s}>{s}</option>)}</select></div><div><label htmlFor="grade-filter">Grade band</label><select id="grade-filter" value={grade} onChange={e=>setGrade(e.target.value)}>{grades.map(g=><option key={g}>{g}</option>)}</select></div></div>
 <div className="actions"><button type="button" className="button secondary" onClick={clear}>Clear filters</button></div><p className="muted small" aria-live="polite">{filtered.length} lesson listing{filtered.length===1?"":"s"} · Sample lessons, not a complete grades 7–12 curriculum.</p>
 {filtered.length?<div className="grid">{filtered.map(l=><article className="card" key={l.slug}><p className="eyebrow">{l.subject}</p><h2>{l.title}</h2><p>{l.description}</p><p className="small muted">{l.grades} · Estimated {l.minutes} min</p>{l.ready?<Link className="button" href={"/learn/"+l.slug}>Start lesson →</Link>:<p><strong>Coming soon</strong></p>}</article>)}</div>:<div className="card"><h2>No lessons found yet</h2><p>Try another search or clear a filter to see all lesson listings.</p><button type="button" className="button secondary" onClick={clear}>Clear filters</button></div>}
 </main>;
}
