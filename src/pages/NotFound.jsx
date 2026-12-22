import { Link } from 'react-router-dom';

export default function NotFound() {
  return <section className="page container not-found"><span className="section-kicker">ERROR / 404</span><h1>It looks like we are a little <em>lost.</em></h1><p>This page does not exist, but there is plenty more to explore.</p><Link className="button button-dark" to="/">Back to home <span>↗</span></Link></section>;
}