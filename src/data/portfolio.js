export const personal = {
  name:       'Joel Simon',
  title:      'CS Graduate & Full-Stack Developer',
  tagline:    'I build things that live on the internet.',
  bio: `I'm a Computer Science graduate passionate about building elegant, performant
software. I love working across the full stack — from designing intuitive UIs to
architecting reliable back-end systems. When I'm not coding I'm exploring open-source
projects and writing about what I've learned.`,
  email:      'joel7simon7@email.com',
  location:   'Mumbai, India',
  github:     'https://github.com/JOEL-7125',
  linkedin:   'www.linkedin.com/in/joe-sim',
  resumeUrl:  '/resume.pdf',
  avatarInitials: 'JS',
}

export const skills = [
  {
    category: 'Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'SQL'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'Django', 'REST APIs'],
  },
  {
    category: 'Data & Cloud',
    items: ['PostgreSQL', 'MongoDB', 'Docker'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Linux', 'Figma', 'Postman'],
  },
]

export const projects = [
  {
    title:       'Portfolio Website',
    description: 'This site — built with Next.js 14 and Tailwind CSS, deployed on Vercel.',
    tags:        ['Next.js', 'Tailwind CSS', 'JavaScript'],
    github:      'https://github.com/JOEL-7125/joe-sim',
    live:        null,
    featured:    false,
    highlight:   '',
  },

  {
    title:       'Django Todo App',
    description: 'A simple todo app built with Django and PostgreSQL.',
    tags:        ['Django', 'PostgreSQL', 'Python'],
    github:      'https://github.com/JOEL-7125/django-todo',
    live:        null,
    featured:    false,
    highlight:   'Django Todo: auto-login, private tasks, and task completion features.',
  },
]

export const experience = [
  {
    role:        'Software Developer',
    company:     'Cezen Technologies Pvt Ltd',
    period:      'Aug 2026 - Ongoing',
    description: 'Worked at a networking company providing hardware and software as a service. Gained experience with Networking, switches, routers, Ubuntu, SSH, NMS, NAC, and IP PBX systems. Developed skills in full-stack development using Node.js, Django, PostgreSQL, and SQL.',
    tags:        ['Node.js', 'Django', 'PostgreSQL', 'SQL'],
  }
]

export const education = {
  degree:      'Bachelor in Computer Science',
  institution: 'Mumbai University',
  year:        '2023 – 2026',
  gpa:         '7 / 10',
  courses:     ['Data Structures & Algorithms', 'Operating Systems', 'Database Management', 'Computer Networks', 'Machine Learning', 'Software Engineering'],
}
