const teachers = [
  { name: 'Oleksandr Koval', specialty: 'Frontend Development', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80' },
  { name: 'Mariia Melnyk', specialty: 'UI/UX Design', photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=700&q=80' },
  { name: 'Andrii Bondar', specialty: 'Python Development', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80' },
  { name: 'Olena Shevchenko', specialty: 'QA Engineering', photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80' },
];

export default function Teachers() {
  return <section className="page container"><span className="section-kicker">02 / OUR TEAM</span><div className="page-heading"><h1>People who <em>inspire.</em></h1><p>Our teachers share their experience, support you and help you grow.</p></div><div className="teacher-grid">{teachers.map((teacher, index) => <article className="teacher-card" key={teacher.name}><div className="teacher-image"><img src={teacher.photo} alt={`Teacher ${teacher.name}`} /><span>0{index + 1}</span></div><div className="teacher-info"><div><h2>{teacher.name}</h2><p>{teacher.specialty}</p></div><span>↗</span></div></article>)}</div></section>;
}