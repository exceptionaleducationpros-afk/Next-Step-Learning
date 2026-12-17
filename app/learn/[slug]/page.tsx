import LessonClient from "./LessonClient";
import { lessons } from "./lessons";

export function generateStaticParams(){return Object.keys(lessons).map(slug=>({slug}));}

export default async function LessonPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 return <LessonClient slug={slug}/>;
}
