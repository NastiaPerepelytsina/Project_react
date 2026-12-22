import { Link } from 'react-router-dom';

const courses = [
  { number: '01', category: 'DEVELOPMENT', title: 'Frontend Development', description: 'Build modern, user-friendly websites with HTML, CSS, JavaScript and React.', duration: '6 months', price: '24,000 UAH', color: 'lime' },
  { number: '02', category: 'DESIGN', title: 'UI/UX Design', description: 'Learn to research user needs and design intuitive interfaces.', duration: '4 months', price: '18,000 UAH', color: 'peach' },
  { number: '03', category: 'DEVELOPMENT', title: 'Python Development', description: 'Master Python and build your own applications, step by step.', duration: '6 months', price: '24,000 UAH', color: 'lavender' },
  { number: '04', category: 'TESTING', title: 'QA Engineering', description: 'Learn how to find bugs and make digital products better.', duration: '4 months', price: '16,000 UAH', color: 'blue' },
];

export default function Courses() {
  return <section className="page container"><span className="section-kicker">01 / LEARNING</span><div className="page-heading"><h1>Choose your <em>path.</em></h1><p>New opportunities start with knowledge. Find the course that is right for you.</p></div><div className="course-grid">{courses.map((course) => <article className={`course-card ${course.color}`} key={course.title}><div className="card-top"><span>{course.category}</span><span>{course.number} / 04</span></div><h2>{course.title}</h2><p>{course.description}</p><div className="course-meta"><div><small>DURATION</small><strong>{course.duration}</strong></div><div><small>PRICE</small><strong>{course.price}</strong></div><Link to="/contacts" aria-label={`Ask about ${course.title}`}>↗</Link></div></article>)}</div><p className="page-footnote">Not sure where to start? <Link to="/contacts">Contact us →</Link></p></section>;
}