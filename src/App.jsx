import { useState } from 'react';
import Nav     from './components/Nav';
import Home    from './components/Home';
import About   from './components/About';
import Projects from './components/Project';
import Skills  from './components/Skills';
import Contact from './components/Contact';

const PAGES = { home: Home, about: About, projects: Projects, skills: Skills, contact: Contact };

export default function App() {
  const [page, setPage] = useState('home');

  // Scroll to top on page change
  const navigate = (p) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setPage(p);
  };

  const Page = PAGES[page] || Home;

  return (
    <>
      <Nav setPage={navigate} />
      <Page setPage={navigate} />
    </>
  );
}