# Joel Simon — Personal Portfolio

A responsive developer portfolio showcasing projects, technical skills and professional experience. Built with Next.js 16, React, Tailwind CSS and Framer Motion.

## Getting started

```bash
git clone https://github.com/JOEL-7125/joe-sim.git
cd joe-sim
npm ci
npm run dev
```

Open http://localhost:3000. For a production build:

```bash
npm run build
npm start
```

## Project structure

```text
joe-sim/
├── public/          # Images, favicon and resume (when supplied)
├── src/
│   ├── app/         # Pages, layout, global styles and social preview assets
│   ├── components/  # Portfolio sections and animations
│   └── data/        # Biography, projects, skills and experience
├── package.json
└── README.md
```

## Customization

- Update `src/data/portfolio.js` to edit your profile and projects.
- Place your resume at `public/resume.pdf`.
- Edit `src/app/globals.css` for theme colours.
- Replace `src/app/opengraph-image.png` and `src/app/twitter-image.png` to update social previews.
- Check the deployed site's `og:image` and `twitter:image` metadata use the public domain. If needed, set `metadataBase` in `src/app/layout.js` to your actual HTTPS origin.

## Deployment

Import the repository into Vercel or deploy the production Next.js build on a supported host.

## License

MIT — see `LICENSE`.
