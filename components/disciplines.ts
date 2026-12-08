import {
  Braces, PanelsTopLeft, Server, ScanEye, ChartNoAxesCombined, Database, CloudUpload,
  GitBranch, Cable, Workflow, FileText, Camera, MessageSquare, Image, ChartLine,
  KeyRound, Mail, FolderCode, FileJson, type LucideIcon,
} from 'lucide-react';

const source = 'https://github.com/kayastha-07/contextweave-ai/blob/main/';
type Reference = { label: string; href: string };
interface Discipline {
  name: string;
  icon: LucideIcon;
  technologies: string;
  description: string;
  implementation: string;
  flow: [string, string, string];
  endpoints: [LucideIcon, LucideIcon];
  links: Reference[];
  documented?: string;
}

const context = { label: 'ContextWeave', href: '#contextweave' };
const sign = { label: 'AI SignBridge', href: '#signbridge' };
const contact = { label: 'Portfolio contact', href: '#contact' };
const file = (name: string) => ({ label: name, href: source + name });

export const disciplines: Discipline[] = [
  {
    name: 'Backend engineering', icon: Server, technologies: 'FastAPI · Python · Pydantic',
    description: 'ContextWeave serves its note editor and its analysis API from the same Python application. A signed-in user can add a note and request a report from the dashboard.',
    implementation: 'ContextWeave / note submission', flow: ['Note editor', 'POST /add-note', 'Saved note'],
    endpoints: [FileText, Database], links: [context, file('app.py')], documented: 'Additional toolkit · Express',
  },
  {
    name: 'Programming languages', icon: Braces, technologies: 'Python · TypeScript · JavaScript',
    description: 'I use Python for behavioral analysis, TypeScript for this portfolio’s interface and contact endpoint, and JavaScript for the interactions in my storefront project.',
    implementation: 'Portfolio / contact request', flow: ['Form fields', 'TypeScript handler', 'JSON response'],
    endpoints: [PanelsTopLeft, FileJson], links: [contact, context], documented: 'Programming background · C++',
  },
  {
    name: 'Frontend engineering', icon: PanelsTopLeft, technologies: 'React · HTML · CSS · Tailwind CSS',
    description: 'The project viewer couples native scrolling to a pinned preview. It switches to inline screenshots on touch devices and opens the same full-size image from either layout.',
    implementation: 'Portfolio / project viewer', flow: ['Case study', 'Image preview', 'Native dialog'],
    endpoints: [FileText, Image], links: [{ label: 'Project viewer', href: '#projects' }],
  },
  {
    name: 'AI & machine learning', icon: ScanEye, technologies: 'Python · OpenCV · TensorFlow',
    description: 'For the Smart India Hackathon, I worked on a sign-language translator that connects visual gesture recognition to text and speech.',
    implementation: 'AI SignBridge / recognition', flow: ['Hand gesture', 'Recognition', 'Text & speech'],
    endpoints: [Camera, MessageSquare], links: [sign],
  },
  {
    name: 'Data processing', icon: ChartNoAxesCombined, technologies: 'NumPy · Python · JSON',
    description: 'ContextWeave takes up to 14 past scores and fits a weighted line. Recent entries have more influence on the next three predicted scores.',
    implementation: 'ContextWeave / forecasting', flow: ['Score history', 'Weighted fit', '3-day forecast'],
    endpoints: [FileJson, ChartLine], links: [{ label: 'Try the forecast', href: '#contextweave-study' }, file('forecasting_engine.py')],
  },
  {
    name: 'Databases & storage', icon: Database, technologies: 'SQLite · SQLAlchemy · Supabase',
    description: 'SQLAlchemy relates users to notes in ContextWeave’s SQLite database. This portfolio stores incoming messages in a Supabase table.',
    implementation: 'ContextWeave / persistence', flow: ['FastAPI route', 'ORM session', 'SQLite'],
    endpoints: [Server, Database], links: [file('database.py'), contact],
  },
  {
    name: 'Cloud & deployment', icon: CloudUpload, technologies: 'Railway · Uvicorn · Vercel',
    description: 'ContextWeave starts its FastAPI service on Railway with Uvicorn. This portfolio has a Vercel contact function and a route rewrite for its awards page.',
    implementation: 'ContextWeave / deployment', flow: ['GitHub repo', 'Railway deploy', 'Uvicorn service'],
    endpoints: [GitBranch, Server], links: [file('Procfile'), { label: 'Awards route', href: '/achievements' }],
  },
  {
    name: 'Developer tools', icon: GitBranch, technologies: 'Git · GitHub · npm · Vite',
    description: 'The public ContextWeave repository tracks the application and its Python requirements together. Here, npm scripts run Vite for local development and production builds.',
    implementation: 'Portfolio / build', flow: ['TSX & CSS', 'Vite build', 'Static assets'],
    endpoints: [FolderCode, PanelsTopLeft], links: [{ label: 'ContextWeave repository', href: 'https://github.com/kayastha-07/contextweave-ai' }],
  },
  {
    name: 'APIs & integrations', icon: Cable, technologies: 'REST · Resend · Nodemailer · reCAPTCHA',
    description: 'ContextWeave delivers verification codes through Resend. The portfolio verifies a contact request on the server, saves the message and sends an email notification.',
    implementation: 'ContextWeave / verification', flow: ['Code request', 'Resend email', 'Code verification'],
    endpoints: [Mail, KeyRound], links: [file('email_service.py'), contact],
  },
  {
    name: 'Software architecture', icon: Workflow, technologies: 'Python modules · Node.js · Serverless functions',
    description: 'ContextWeave keeps HTTP routes, score forecasting and persistence in separate modules. The portfolio keeps browser code separate from the server-side contact handler.',
    implementation: 'ContextWeave / forecast request', flow: ['GET /forecast', 'Forecast engine', 'JSON forecast'],
    endpoints: [Server, FileJson], links: [file('app.py'), file('forecasting_engine.py')], documented: 'Programming foundations · Data structures',
  },
];
