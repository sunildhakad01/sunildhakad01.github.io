import fs from 'node:fs';
import path from 'node:path';
import { profile } from '../data/profile';

/** Build-time check, so the resume link never points at a missing file. */
export const hasResume = fs.existsSync(path.join(process.cwd(), 'public', profile.resumePath));

export const nav = [
  { href: '/work/', label: 'Work' },
  { href: '/research/', label: 'Research' },
  { href: '/journey/', label: 'Journey' },
  { href: '/beyond/', label: 'Beyond Work' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

export const projectHref = (p: { id: string; caseStudy: boolean; repo: string }) => (p.caseStudy ? `/work/${p.id}/` : p.repo);
