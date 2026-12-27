export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  month: string;
  category: 'Systems' | 'Applied AI';
  theme: 'route' | 'ledger' | 'voice';
  overview: string;
  opening: string;
  architecture: readonly (readonly [string, string])[];
  decisions: readonly (readonly [string, string])[];
  stack: readonly string[];
  result: string;
  live?: string;
  source: string;
  screenshot?: { src: string; width: number; height: number; alt: string; caption: string };
};

export const projects: readonly Project[] = [
  {
    slug: 'strata-dispatch',
    title: 'Strata Dispatch',
    month: 'December 2026',
    category: 'Systems',
    theme: 'route',
    source: 'https://github.com/krishna-dtu/strata-dispatch',
    live: 'https://stratadispatcher.netlify.app/',
    overview:
      'A C++ simulator that plans waste collection routes as bins fill up and trucks run out of room.',
    subtitle: 'Which bin should the truck visit next?',
    opening:
      'The screenshot below shows 18 bins on the campus map. Seven are due for collection, with 1,296 litres between them. I wanted to work out which stops could share a trip and how far the trucks would have to drive.',
    decisions: [
      [
        'The last 60 litres',
        'Imagine a truck has 300 litres of space left. The Dining Hall bin holds 240 litres, so emptying it leaves room for 60. The Main Canteen is close by, but its bin already has 235.2 litres in it. Even if the road between them is the shortest one on the map, the truck can’t take both loads on this trip.',
      ],
      [
        'Choosing the order of stops',
        'I used Dijkstra’s algorithm to calculate road distances between stops. Then I built a first route by picking the nearest bin whose contents would fit. That’s a quick way to get a workable route, but it can leave an awkward detour at the end. I used 2-opt to try reversing sections of the route and kept the changes that shortened the trip.',
      ],
      [
        'How long can a bin wait?',
        'The Main Canteen bin is 98% full in the screenshot, with about an hour left before it fills up. To estimate that time, I used moving averages to smooth the simulated readings and linear regression to estimate how quickly the level was rising. The queue shows the forecast beside the current reading so a dispatcher can see which stops are getting urgent.',
      ],
    ],
    screenshot: {
      src: '/work/strata.jpg',
      width: 1363,
      height: 936,
      alt: 'A campus map with simulated bins and a waste collection queue.',
      caption:
        'The browser demo uses simulated bins and vehicles. The collection queue sits next to the map.',
    },
    architecture: [
      [
        'Simulated readings',
        'The simulator updates the fill level of each bin and moves vehicles around the campus.',
      ],
      [
        'C++ backend',
        'I used Crow for the REST endpoints, with authentication and role-based access. SQLite keeps the current state.',
      ],
      [
        'Route planner',
        'The planner uses road distances, the collection queue and the capacity left on each truck to pick the next stops.',
      ],
      [
        'Live map',
        'React receives vehicle updates over WebSockets. Leaflet draws the trucks and routes on the map.',
      ],
    ],
    stack: ['C++17', 'Crow', 'React', 'TypeScript', 'SQLite', 'WebSockets', 'Leaflet', 'CMake'],
    result:
      'The trucks covered 30.53% less distance in the simulation. Across 5,118 predictions, the fill estimates were off by 1.04 percentage points on average. I ran 525 unit assertions and 10 integration tests. I’d want to try the planner with real traffic and noisy sensor readings before assuming those savings would hold on the road.',
  },
  {
    slug: 'ledger-copilot',
    title: 'Ledger Copilot',
    month: 'August 2026',
    category: 'Applied AI',
    theme: 'ledger',
    source: 'https://github.com/krishna-dtu/ledger-copilot',
    live: 'https://ledger-copilot-xi.vercel.app/',
    overview:
      'A tool for comparing two sets of payment records and investigating the ones that don’t line up.',
    subtitle: 'Who gets to decide if two payments match?',
    opening:
      'I wanted to ask “Which payments need a second look?” and be able to check the answer against the original records. One row in the demo shows why that matters.',
    decisions: [
      [
        'A ₹27 difference',
        'Look up TXN0046 in the screenshot below. The internal ledger shows ₹17,315 and the bank shows ₹17,288. The transaction ID agrees, but the amounts differ by ₹27. If I’d stopped at matching the ID, that payment would have looked settled. The dashboard flags the difference and shows both amounts side by side.',
      ],
      [
        'What the matching rules do',
        'I wrote exact and fuzzy matching rules in TypeScript so I could run the same two feeds through them repeatedly and test the results. The engine distinguishes six kinds of exceptions. A duplicate entry calls for a different check from a payment that appears in only one feed, so I made the list searchable by transaction ID and filterable by issue.',
      ],
      [
        'Where Gemini comes in',
        'Once the matching code has done its work, I can ask a narrower question, like “How many payments have different amounts?” I gave Gemini access to three API routes through function calling. I can check the answer against the dashboard, where the sample run shows five amount mismatches. The public demo uses a mock assistant.',
      ],
    ],
    screenshot: {
      src: '/work/ledger.jpg',
      width: 1348,
      height: 926,
      alt: 'Ledger Copilot showing 110 matches out of 138 records, a list of exceptions and a chat panel.',
      caption:
        'This demo uses synthetic records and a mock assistant. I used Gemini in the academic version.',
    },
    architecture: [
      ['Input records', 'Two synthetic settlement feeds supply the records for comparison.'],
      [
        'Matching rules',
        'The engine compares the feeds and flags the pairs that need a closer look.',
      ],
      [
        'Settlement API',
        'Supabase stores the data. Three API routes make the results available to the assistant.',
      ],
      [
        'Review dashboard',
        'I used Next.js to show the matches, exceptions and chat in one place and deployed it on Vercel.',
      ],
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Gemini API', 'Tailwind CSS', 'Vercel'],
    result:
      'The demo paired 110 of 138 synthetic records, a match rate of 79.7%. I’d need a set of independently verified pairs to measure how often the engine picked the right transaction. More than 60 tests passed, but those checks alone can’t tell me the false-match rate on live bank data.',
  },
  {
    slug: 'gramai',
    title: 'GramAI',
    month: 'February 2026',
    category: 'Applied AI',
    theme: 'voice',
    source: 'https://github.com/krishna-dtu/GramAI',
    overview:
      'A Telegram bot that turns Hindi, Hinglish and English voice notes into records ASHA workers can review.',
    subtitle: 'What happens when a voice note switches languages halfway through?',
    opening:
      'An ASHA worker might start a sentence in Hindi, use an English word for a symptom and switch straight back. I built GramAI to turn a Telegram recording like that into a short, timestamped draft a person could check.',
    decisions: [
      [
        'One word changes the record',
        'Take a made-up voice note, “Do din se fever hai, cough nahi hai.” In English, that’s “I’ve had a fever for two days and no cough.” Both symptoms appear in the sentence. A useful draft has to keep the two days attached to the fever and make it clear that the speaker denied having a cough.',
      ],
      [
        'Finding where a mistake happened',
        'I used Whisper Large v3 through Groq to transcribe the recording, with a prompt that includes Indian medical terms. Then Llama 3.3 70B extracts symptoms and vital signs. Keeping those steps separate gives me a way to investigate errors. If “nahi” disappears from the transcript, I’d check the audio first. If it’s there but the draft lists a cough, I’d look at the extraction step.',
      ],
      [
        'What the reviewer sees',
        'I used FastAPI and Pandas to serve timestamped entries to a React dashboard. Each draft includes recommendations in Hindi and English. I added a flag for input the model doesn’t recognise, but a fluent transcription can still contain a mistake. The reviewer needs to compare the draft with the recording.',
      ],
    ],
    architecture: [
      [
        'Voice note',
        'The starting point is a single Telegram audio message in Hindi, Hinglish or English.',
      ],
      ['Transcript', 'Whisper Large v3 transcribes the recording through the Groq API.'],
      [
        'Structured draft',
        'Llama extracts fields from the transcript and flags input it cannot recognise.',
      ],
      [
        'Review screen',
        'I built a FastAPI service with Pandas to return timestamped records as JSON for a React dashboard.',
      ],
    ],
    stack: [
      'Python',
      'Groq API',
      'Whisper Large v3',
      'Llama 3.3 70B',
      'Telegram Bot API',
      'FastAPI',
      'Pandas',
      'React',
    ],
    result:
      'GramAI is an academic prototype. I haven’t measured transcription accuracy or clinically validated the output. My next test would use paired recordings that differ by just one word, like “hai” and “nahi”, and check whether both language versions preserve the difference. The drafts should never guide medical decisions.',
  },
];

export function selectProjects(query: string, category: string) {
  const words = query.trim().toLowerCase().split(/\s+/);
  return projects.filter((p) => {
    const index = [
      p.title,
      p.subtitle,
      p.overview,
      p.opening,
      p.category,
      ...p.stack,
      ...p.architecture.flat(),
      ...p.decisions.flat(),
    ]
      .join(' ')
      .toLowerCase();
    return (
      (category === 'All' || category === p.category) && words.every((word) => index.includes(word))
    );
  });
}
