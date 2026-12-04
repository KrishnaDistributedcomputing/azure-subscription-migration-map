import Link from "next/link";
import { ArrowUpRight, BookOpen, Network } from "lucide-react";

export function TrainingCourses({ active }: { active: "foundations" | "modern" }) {
  return <section id="training-courses" className="training-course-picker" aria-label="Training courses"><div><span className="food-kicker">YOUR LEARNING LIBRARY</span><h2>Two courses. One stronger operating habit.</h2><p>Choose a path. Each course keeps its own device-local work; switching never clears the other course.</p></div>
    <div className="training-course-grid"><Link href="/training" aria-current={active === "foundations" ? "page" : undefined} className="training-course-card"><BookOpen size={24} /><span>Business Foundations</span><p>Tea-shop operations and ten digital offer models.</p><small>15 lessons · Stock and cost practice · ~166 minutes</small><strong>{active === "foundations" ? "Current course" : "Open foundations"} <ArrowUpRight size={16} /></strong></Link>
      <Link href="/training/modern-sales" aria-current={active === "modern" ? "page" : undefined} className="training-course-card"><Network size={24} /><span>Modern Sales Channels</span><p>A lead-to-support operating model for sales, marketing, fulfilment, and community teams.</p><small>7 modules · 13 channels · 19 lessons · ~6 hours</small><strong>{active === "modern" ? "Current course" : "Open modern sales"} <ArrowUpRight size={16} /></strong></Link></div>
  </section>;
}
