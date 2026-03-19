# Joel Brook - Personal Portfolio Website

A modern, responsive portfolio website built with Next.js 14, featuring a warm and cozy UI design. This portfolio showcases projects, blog posts, resume, and an about section for Joel Brook, a Computer Science student at Northeastern University.

## Features

- **Modern Tech Stack**: Built with Next.js 14, React, TypeScript, and Tailwind CSS
- **Dark Mode Design**: Cool blue/gray color palette for a professional, modern aesthetic
- **Blog System**: Advanced MDX-powered blog with search, tags, and syntax highlighting
- **Projects Showcase**: Filterable project gallery with detailed information
- **Resume Page**: Professional resume display with experience, education, and skills
- **Responsive Design**: Mobile-first approach with smooth animations
- **SEO Optimized**: Meta tags and Open Graph support
- **Performance**: Optimized for fast loading and excellent Core Web Vitals

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd personal-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── blog/              # Blog pages
│   ├── projects/          # Projects page
│   ├── resume/            # Resume page
│   ├── about/             # About page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── Header.tsx        # Navigation header
│   └── Footer.tsx        # Site footer
├── content/              # Content files
│   └── blog/            # MDX blog posts
├── lib/                  # Utility functions
│   ├── blog.ts          # Blog helpers
│   ├── projects.ts      # Projects data
│   └── resume.ts        # Resume data
└── public/              # Static assets

```

## Customization

### Colors

Edit the color palette in `app/globals.css`:

```css
:root {
  --background: #0d1b2a;  /* rich-black */
  --foreground: #e0e1dd;  /* platinum */
  --primary: #415a77;     /* yinmn-blue */
  --secondary: #778da9;   /* silver-lake-blue */
  --accent: #1b263b;      /* oxford-blue */
  /* Additional colors */
  --rich-black: #0d1b2a;
  --oxford-blue: #1b263b;
  --yinmn-blue: #415a77;
  --silver-lake-blue: #778da9;
  --platinum: #e0e1dd;
}
```

The site uses a dark mode with cool blue/gray tones for a professional, modern look.

### Customizing Content

The site is already personalized with Joel Brook's information. To make changes:

1. **Update site metadata** in `app/layout.tsx`
2. **Edit header/footer** in `components/Header.tsx` and `components/Footer.tsx`
3. **Modify resume data** in `lib/resume.ts` (experience, education, skills)
4. **Update projects** in `lib/projects.ts`
5. **Change about page content** in `app/about/page.tsx`

### Adding Blog Posts

Create new MDX files in `content/blog/`:

```mdx
---
title: "Your Post Title"
date: "2024-01-01"
description: "Post description"
tags: ["tag1", "tag2"]
---

# Your Content Here

Write your blog post content using Markdown/MDX...
```

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and configure the build
4. Click "Deploy"

Your site will be live in minutes!

### Environment Variables

No environment variables are required for basic functionality. Add any API keys or secrets to `.env.local` (not tracked by git).

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Content**: MDX with next-mdx-remote
- **Code Highlighting**: Rehype Highlight
- **Deployment**: Vercel

## Performance

This site is optimized for performance with:
- Server-side rendering (SSR) and static generation (SSG)
- Automatic code splitting
- Image optimization
- Minimal JavaScript bundle size

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Design inspiration from [tetraslam.world](https://www.tetraslam.world/)
- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

Made with ❤️ by Joel Brook
