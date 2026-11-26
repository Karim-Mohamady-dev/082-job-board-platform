export type JobType = 'fullTime' | 'partTime' | 'remote'
export interface Job { id: string; title: string; company: string; location: string; type: JobType; salaryMin: number; salaryMax: number; experience: number; skills: string[]; description: string; posted: string }
export interface Company { name: string; industry: string; size: string; location: string; about: string }
export interface Application { id: string; jobId: string; jobTitle: string; company: string; name: string; email: string; date: string }
export const jobs: Job[] = [
  { id: 'jb1', title: 'Frontend developer', company: 'Cedar Stay', location: 'Cairo', type: 'fullTime', salaryMin: 1800, salaryMax: 2400, experience: 3, skills: ['React', 'TypeScript', 'Tailwind'], description: 'Own the booking interface for a small hotel group. You will work with a designer and a backend developer on a two person product team.', posted: '2026-11-24' },
  { id: 'jb2', title: 'Product designer', company: 'Vela Studio', location: 'Remote', type: 'remote', salaryMin: 2100, salaryMax: 2800, experience: 4, skills: ['Figma', 'UX research', 'Prototyping'], description: 'Redesign checkout and onboarding for fashion clients. Weekly user testing is part of the role.', posted: '2026-11-23' },
  { id: 'jb3', title: 'Arabic content editor', company: 'Paper Lane Books', location: 'Alexandria', type: 'partTime', salaryMin: 700, salaryMax: 950, experience: 2, skills: ['Arabic', 'Editing', 'SEO'], description: 'Edit and publish book guides and author interviews in Arabic, three days a week.', posted: '2026-11-22' },
  { id: 'jb4', title: 'Backend developer', company: 'Northwind Studio', location: 'Cairo', type: 'fullTime', salaryMin: 2200, salaryMax: 2900, experience: 4, skills: ['Node.js', 'PostgreSQL', 'APIs'], description: 'Build and maintain the APIs behind a media production dashboard used by 40 staff.', posted: '2026-11-21' },
  { id: 'jb5', title: 'Customer success lead', company: 'Souk Kitchen', location: 'Remote', type: 'remote', salaryMin: 1500, salaryMax: 1900, experience: 3, skills: ['Support', 'Onboarding', 'Arabic'], description: 'Own onboarding for new kitchen store sellers and run the weekly support review.', posted: '2026-11-20' },
  { id: 'jb6', title: 'Marketing analyst', company: 'North Roast', location: 'Giza', type: 'fullTime', salaryMin: 1300, salaryMax: 1700, experience: 2, skills: ['Analytics', 'Sheets', 'Ads'], description: 'Report on weekly campaigns and help the team decide where the next budget goes.', posted: '2026-11-19' },
]
export const companies: Record<string, Company> = {
  'Cedar Stay': { name: 'Cedar Stay', industry: 'Hospitality', size: '24 people', location: 'Cairo', about: 'A small hotel group with three properties in Cairo and the North Coast.' },
  'Vela Studio': { name: 'Vela Studio', industry: 'Design agency', size: '18 people', location: 'Remote', about: 'A design studio working with fashion and retail clients across the region.' },
  'Paper Lane Books': { name: 'Paper Lane Books', industry: 'Publishing', size: '11 people', location: 'Alexandria', about: 'An independent bookshop and publisher focused on Arabic literature.' },
  'Northwind Studio': { name: 'Northwind Studio', industry: 'Media production', size: '40 people', location: 'Cairo', about: 'A production studio making films, courses and brand work.' },
  'Souk Kitchen': { name: 'Souk Kitchen', industry: 'E-commerce', size: '31 people', location: 'Remote', about: 'An online store for kitchen tools with sellers across Egypt.' },
  'North Roast': { name: 'North Roast', industry: 'Food and drink', size: '16 people', location: 'Giza', about: 'A coffee roaster with two cafes and a growing online shop.' },
}
