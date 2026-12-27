'use client';
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { Copy, Download, FileText, Menu, X } from 'lucide-react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { chapters, profile as p } from '@/data/profile';
import { Mark } from './Identity';

type Panel = 'menu' | 'resume';
type Actions = { show: (view: Panel | null) => void; copy: (value: string) => void };
const Context = createContext<Actions | null>(null);
function useTools() {
  const tools = useContext(Context);
  if (!tools) throw new Error('SiteShell missing');
  return tools;
}
const titles = { menu: 'Navigation', resume: 'Résumé' };
function Nav({ mobile = false, active }: { mobile?: boolean; active: string }) {
  const { show } = useTools();
  return (
    <nav className={mobile ? 'menuNav' : 'desktopNav'} aria-label={mobile ? 'Mobile' : 'Main'}>
      {chapters
        .slice(1)
        .filter(([id]) => mobile || !['skills', 'recognition'].includes(id))
        .map(([id, label]) => (
          <a
            key={id}
            href={'/#' + id}
            aria-current={id === active ? 'location' : undefined}
            onClick={() => show(null)}
          >
            {label}
          </a>
        ))}
    </nav>
  );
}

export function ResumeLink({ header = false }: { header?: boolean }) {
  const { show } = useTools();
  return (
    <a
      className={header ? 'pill solid navResume' : 'textLink'}
      href={p.resume}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        show('resume');
      }}
    >
      <FileText size={header ? 16 : 18} />
      Résumé
    </a>
  );
}
export function CopyButton({ value, label }: { value: string; label: string }) {
  const { copy } = useTools();
  return (
    <button
      className="copyButton"
      type="button"
      aria-label={'Copy ' + label}
      title={'Copy ' + label}
      onClick={() => copy(value)}
    >
      <Copy size={17} />
    </button>
  );
}

function Resume() {
  return (
    <div className="resumeBody">
      <div className="resumeActions">
        <a className="pill solid" href={p.resume} download>
          <Download size={16} />
          Download PDF
        </a>
        <a className="textLink" href={p.resume} target="_blank" rel="noopener noreferrer">
          Open PDF in new tab
        </a>
      </div>
      <div className="paper" tabIndex={0} role="region" aria-label="Scrollable résumé preview">
        <Image
          src="/resume-page.webp"
          loading="eager"
          width={1632}
          height={2112}
          alt={'One-page résumé of ' + p.name + '. Open the PDF above for selectable text.'}
        />
      </div>
    </div>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [view, show] = useState<Panel | null>(null);
  const [toast, notify] = useState('');
  const [active, setActive] = useState('');
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const copy = useCallback(async (value: string) => {
    let status = 'Copied to clipboard.';
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      status = 'Copy manually: ' + value;
    }
    clearTimeout(timer.current);
    notify(status);
    timer.current = setTimeout(() => notify(''), 3700);
  }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>('.siteHeader')!;
    const sections = chapters.map(([id]) => document.getElementById(id)).filter((node) => !!node);
    function update() {
      const id =
        scrollY > 0 &&
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2 &&
        sections.length
          ? 'contact'
          : sections.filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.32).at(-1)?.id;
      setActive(id ?? (path?.startsWith('/work/') ? 'work' : ''));
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.setProperty(
        '--progress',
        String(max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0),
      );
      bar.classList.toggle('scrolled', scrollY > 8);
    }
    const frame = requestAnimationFrame(update);
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, [path]);
  useEffect(() => {
    const d = dialog.current!;
    if (view) {
      if (!d.open) d.showModal();
      d.querySelector('button')?.focus({ preventScroll: true });
    } else if (d.open) d.close();
  }, [view]);
  useEffect(() => {
    function resize() {
      if (view === 'menu' && innerWidth >= 800) show(null);
    }
    function historyChanged() {
      show(null);
    }
    addEventListener('popstate', historyChanged);
    addEventListener('resize', resize);
    return () => {
      removeEventListener('popstate', historyChanged);
      removeEventListener('resize', resize);
    };
  }, [view]);
  return (
    <Context.Provider value={{ show, copy }}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="siteHeader">
        <div className="frame headInner">
          <Mark />
          <Nav active={active} />
          <div className="headActions">
            <ResumeLink header />
            <button
              className="menuToggle"
              aria-label="Open navigation"
              aria-expanded={view === 'menu'}
              onClick={() => show('menu')}
            >
              <Menu size={23} />
            </button>
          </div>
        </div>
      </header>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="dialogTitle"
        className={'sheet ' + (view ?? '')}
        onCancel={(e) => {
          e.preventDefault();
          show(null);
        }}
        onClick={(e) => {
          if (e.target === dialog.current) show(null);
        }}
      >
        <div className="sheetInside">
          <div className="sheetTitle">
            <h2 id="dialogTitle">{view && titles[view]}</h2>
            <button aria-label="Close dialog" className="circle" onClick={() => show(null)}>
              <X size={20} />
            </button>
          </div>
          {view === 'menu' && <Nav mobile active={active} />}
          {view === 'resume' && <Resume />}
        </div>
      </dialog>
      <div role="status" className={'toast' + (toast ? ' shown' : '')}>
        {toast}
      </div>
    </Context.Provider>
  );
}
