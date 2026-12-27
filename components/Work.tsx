'use client';
import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { selectProjects } from '@/data/projects';
import { Cover } from './Identity';

export function Work() {
  const [search, query] = useState('');
  const [filter, choose] = useState('All');
  const [open, setOpen] = useState(false);
  const results = selectProjects(search, filter);
  function clear() {
    choose('All');
    query('');
  }
  return (
    <section id="work" className="frame work" aria-labelledby="work-heading">
      <div className="workHead">
        <h2 id="work-heading">
          Selected work
          <svg
            viewBox="0 0 33 30"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.3"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M3 13Q4 8 6 3M12 18L23 7M17 27L30 23" />
          </svg>
        </h2>
        <div className="rule" />
        <button
          type="button"
          aria-expanded={open}
          aria-controls="filters"
          onClick={() => {
            if (open) clear();
            setOpen(!open);
          }}
        >
          {open ? <X size={18} /> : <SlidersHorizontal size={17} />}
          {open ? 'Close filters' : 'Filter'}
        </button>
      </div>
      <div id="filters" hidden={!open} className="filters">
        <div className="filterOptions" role="group" aria-label="Filter projects">
          {['All', 'Systems', 'Applied AI'].map((value) => (
            <button key={value} onClick={() => choose(value)} aria-pressed={filter === value}>
              {value}
            </button>
          ))}
        </div>
        <label className="search">
          <Search size={17} />
          <input
            type="search"
            value={search}
            aria-label="Search work by project or tool"
            placeholder="Search projects or tools"
            onChange={(e) => query(e.target.value)}
          />
        </label>
      </div>
      <div className="sr-only" role="status">
        {results.length} {results.length === 1 ? 'project' : 'projects'}
      </div>
      {!results.length && (
        <p className="noResults">
          Nothing matched that search. <button onClick={clear}>Show all projects</button>
        </p>
      )}
      <div className="workList">
        {results.map((p) => (
          <article className="project" key={p.slug}>
            <a className="projectTitle" href={'/work/' + p.slug + '/'}>
              <Cover theme={p.theme} />
              <h3>{p.title}</h3>
            </a>
            <p>{p.overview}</p>
            <div className="projectLinks">
              <a href={'/work/' + p.slug + '/'} aria-label={'Read about ' + p.title}>
                Project notes
              </a>
              {p.live && (
                <a target="_blank" rel="noreferrer" href={p.live} aria-label={'Try ' + p.title}>
                  Live demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
