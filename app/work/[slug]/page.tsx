import Image from 'next/image';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import { Cover } from '@/components/Identity';
import { Architecture } from '@/components/Architecture';
import { Github, Globe } from 'lucide-react';

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.title, description: project?.overview };
}
export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  const p = projects[i],
    next = projects[(i + 1) % projects.length];
  return (
    <main id="main" className="frame study">
      <div className="studyHero">
        <div>
          <div className="studyMeta">
            <a href="/#work">All projects</a> · {p.month}
          </div>
          <h1>{p.title}</h1>
          <p>{p.overview}</p>
          <div className="studyLinks">
            {p.live && (
              <a className="pill solid" target="_blank" rel="noreferrer" href={p.live}>
                <Globe size={17} /> Live demo
              </a>
            )}
            <a className="textLink" target="_blank" rel="noreferrer" href={p.source}>
              <Github size={19} /> Source code
            </a>
          </div>
        </div>
        <Cover theme={p.theme} />
      </div>
      <article className="reading">
        <h2>{p.subtitle}</h2>
        <p>{p.opening}</p>
        {p.decisions.map(([decision, why]) => (
          <section key={decision}>
            <h3>{decision}</h3>
            <p>{why}</p>
          </section>
        ))}
        <section>
          <h3>{p.theme === 'voice' ? 'Where I’d draw the line' : 'What I measured'}</h3>
          <p>{p.result}</p>
        </section>
        {p.screenshot && (
          <figure className="demoView">
            <a
              href={p.screenshot.src}
              target="_blank"
              rel="noreferrer"
              aria-label={'See the full ' + p.title + ' screenshot'}
            >
              <Image
                src={p.screenshot.src}
                alt={p.screenshot.alt}
                width={p.screenshot.width}
                height={p.screenshot.height}
                loading="lazy"
              />
            </a>
            <figcaption>{p.screenshot.caption}</figcaption>
          </figure>
        )}
        <section id="architecture">
          <h2>How it fits together</h2>
          <Architecture steps={p.architecture} />
          <p className="stack">{p.stack.join(' · ')}</p>
        </section>
      </article>
      <nav className="nextStudy" aria-label="More projects">
        <a href="/#work">All projects</a>
        <a href={'/work/' + next.slug + '/'}>Next up, {next.title}</a>
      </nav>
    </main>
  );
}
