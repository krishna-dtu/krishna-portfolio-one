import { Mail } from 'lucide-react';
import { profile } from '@/data/profile';

export function Mark() {
  return (
    <a className="mark" href="/#home" aria-label={profile.name + ' home'}>
      Krishna Joshi
      <svg viewBox="0 0 150 11" fill="currentColor" aria-hidden="true">
        <path d="M2 8Q61 -2 144 3C153 4 148 5 141 5Q84 3 2 10Z" />
      </svg>
    </a>
  );
}
export function Socials({ email = false }: { email?: boolean }) {
  return (
    <div className="socials">
      <a href={profile.github} target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .5a12 12 0 0 0-3.79 23.38c.6.11.82-.26.82-.58v-2.24c-3.34.72-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.09-.73.09-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.3.76-1.61-2.67-.31-5.47-1.33-5.47-5.94 0-1.31.47-2.39 1.24-3.23-.13-.31-.54-1.53.12-3.19 0 0 1.01-.32 3.3 1.23a11.51 11.51 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.19.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.63-5.48 5.93.43.37.81 1.1.81 2.22v3.31c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
        </svg>
        GitHub
      </a>
      <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M2 0h20q2 0 2 2v20q0 2-2 2H2q-2 0-2-2V2Q0 0 2 0Zm1.8 9h3.4v11.4H3.8Zm1.7-5.8a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM10 9h3.3v1.6c.7-1.3 2-2 3.5-2 3.6 0 4.2 2.4 4.2 5.4v6.4h-3.5v-5.9c0-1.4 0-2.9-1.9-2.9-1.8 0-2.1 1.4-2.1 2.8v6H10Z"
          />
        </svg>
        LinkedIn
      </a>
      {email && (
        <a href={'mailto:' + profile.email}>
          <Mail size={22} strokeWidth={1.85} />
          Email me
        </a>
      )}
    </div>
  );
}
export function Cover({ theme }: { theme: 'route' | 'ledger' | 'voice' }) {
  return (
    <div aria-hidden="true" className={'cover ' + theme}>
      <div />
    </div>
  );
}
