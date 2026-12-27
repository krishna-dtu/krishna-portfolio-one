import Image from 'next/image';
import { Plus } from 'lucide-react';
import { awards, internship, profile as p, skills } from '@/data/profile';
import { projects } from '@/data/projects';
import { Socials } from '@/components/Identity';
import { CopyButton, ResumeLink } from '@/components/SiteShell';
import { Motion } from '@/components/Motion';
import { Work } from '@/components/Work';
import { ContactForm } from '@/components/ContactForm';

function Opening() {
  return (
    <section id="home" className="opening frame" aria-labelledby="title">
      <div className="intro">
        <h1 id="title">
          Hey, I’m{' '}
          <em>
            Krishna
            <svg viewBox="0 0 300 21" fill="none" aria-hidden="true">
              <path
                d="M2 16C67 2 196 -2 297 10C306 12 294 14 286 13C188 7 91 9 8 20C2 21 -3 19 2 16Z"
                fill="currentColor"
              />
              <path
                d="M18 18C114 4 245 9 262 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </em>
          .
        </h1>
        <p>
          I study computer science at <strong>Delhi Technological University</strong>. I’m mostly
          into backend engineering and applied AI.
        </p>
        <p>
          Lately, I’ve been writing C++ to find a shorter route around campus for a virtual garbage
          truck.
        </p>
        <Socials email />
      </div>
      <div className="portrait">
        <Image
          src="/desk-oat.webp"
          width={1402}
          height={1122}
          alt="A pen sketch of Krishna at his laptop with DTU’s Open Air Theatre behind him."
          priority
        />
      </div>
    </section>
  );
}
function About() {
  return (
    <section id="about" className="frame sectionPad split" aria-labelledby="about-heading">
      <div>
        <h2 id="about-heading">A bit about me</h2>
        <figure className="photograph">
          <Image alt="Krishna Joshi" src="/krishna.webp" width={413} height={531} />
          <figcaption>New Delhi, India</figcaption>
        </figure>
      </div>
      <div className="prose reveal">
        <p>
          I’m Krishna Joshi, a third-year computer science student in Delhi. I’m usually the person
          working on what happens after you click a button.
        </p>
        <p>
          Take the map in Strata Dispatch. You see a truck move between bins. The bit I enjoyed
          writing was the logic that decides when the truck has to turn back because the next load
          won’t fit.
        </p>
        <p>When I’m done with code for the day, I like to write poetry in Hindi.</p>
        <div className="education">
          <h3>{p.college}</h3>
          <p>
            {p.degree} · {p.years}
          </p>
          <p>CGPA {p.cgpa}</p>
        </div>
        <ResumeLink />
      </div>
    </section>
  );
}
function Experience() {
  return (
    <section id="experience" className="frame sectionPad split" aria-labelledby="exp-heading">
      <h2 id="exp-heading">Experience</h2>
      <div className="prose reveal">
        <div className="lineTitle">
          <h3>{internship.company}</h3>
          <span>{internship.period}</span>
        </div>
        <p className="role">{internship.role}</p>
        {internship.work.map((job) => (
          <p key={job.title}>{job.body}</p>
        ))}
      </div>
    </section>
  );
}
function Details() {
  return (
    <>
      <section id="skills" className="frame sectionPad split" aria-labelledby="skills-heading">
        <h2 id="skills-heading">What I use</h2>
        <div className="skillList">
          {skills.map(({ title, tools, example, detail }) => (
            <details key={title}>
              <summary>
                {title}
                <Plus size={19} />
              </summary>
              <p>{tools}</p>
              <a href={'/work/' + projects[example].slug + '/'}>
                {detail} in {projects[example].title}
              </a>
            </details>
          ))}
        </div>
      </section>
      <section id="recognition" className="frame sectionPad split" aria-labelledby="awards-heading">
        <h2 id="awards-heading">Recognition</h2>
        <div className="awards">
          {awards.map((a) => (
            <div key={a.year}>
              <div className="lineTitle">
                <h3>{a.name}</h3>
                <time>{a.year}</time>
              </div>
              {a.name === 'Smart India Hackathon' && (
                <p>My team won the internal round and advanced to the national final.</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
function Contact() {
  return (
    <section id="contact" className="frame sectionPad split" aria-labelledby="contact-heading">
      <div className="contactDetails">
        <h2 id="contact-heading">Say hello</h2>
        <p>
          If you’re hiring an intern or want to talk about a project, I’d love to hear from you.
        </p>
        <div>
          <a href={'mailto:' + p.email}>{p.email}</a>
          <CopyButton value={p.email} label="email address" />
        </div>
        <div>
          <a href={'tel:' + p.phone.replaceAll(' ', '')}>{p.phone}</a>
          <CopyButton value={p.phone} label="phone number" />
        </div>
        <Socials />
      </div>
      <ContactForm />
    </section>
  );
}
export default function Home() {
  return (
    <>
      <main id="main">
        <Opening />
        <Work />
        <About />
        <Experience />
        <Details />
        <Contact />
      </main>
      <footer className="frame footer">
        <span>© Krishna Joshi 2026</span>
        <a href="#home">Back to top</a>
      </footer>
      <Motion />
    </>
  );
}
