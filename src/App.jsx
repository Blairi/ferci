import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { SectionDivider } from './components/SectionDivider';
import { Hero } from './sections/Hero';
import { FirstMonth } from './sections/FirstMonth';
import { Memories } from './sections/Memories';
import { Surprises } from './sections/Surprises';
import { Closing } from './sections/Closing';
import { config } from './data/config';

export default function App() {
  useEffect(() => {
    document.title = config.meta.title;
  }, []);

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <FirstMonth />
        <SectionDivider />
        <Memories />
        <SectionDivider />
        <Surprises />
        <SectionDivider />
        <Closing />
      </main>
    </>
  );
}
