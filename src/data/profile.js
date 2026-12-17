// Personal details used across the site. Edit this file to update your info.
// Files referenced here (resume, photo) live in the /public folder.

export const profile = {
  name: 'Krushal Sardhara',
  firstName: 'Krushal',
  lastName: 'Sardhara',
  headline: 'AI/ML developer, Lambton College AI/ML postgraduate',
  tagline: 'Building intelligent solutions through AI & machine learning.',
  location: 'Ottawa, Ontario, Canada',
  city: 'Ottawa',
  timeZone: 'America/Toronto',
  email: 'krushalsardhara1608@gmail.com',
  githubUser: 'Krushal16',
  github: 'https://github.com/Krushal16',
  linkedin: 'https://www.linkedin.com/in/krushal-sardhara/',

  // Put your resume at public/resume.pdf (the build warns if it's missing).
  resume: 'resume.pdf',
  resumeDownloadName: 'Krushal_Sardhara_Resume.pdf',

  // Optional portrait: add public/profile.jpg (4:5, at least 800×1000), then set photo: 'profile.jpg'.
  // While this is null the hero shows a monogram instead.
  photo: 'profile.jpg',

  availability: {
    short: 'Open to full-time roles',
    dates: 'Available now',
    roles: 'machine learning, AI and LLM engineering, data science and Python development',
    where: 'based in Ottawa and open to on-site, hybrid or remote roles across Canada',
  },

  // Rotating words in the hero ("I build intelligent solutions with …")
  focus: ['machine learning', 'LLMs & AI agents', 'NLP', 'data science'],
}

// Resolve a file in /public against Vite's base path (works on GitHub Pages sub-paths).
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`
