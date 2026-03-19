import Link from 'next/link';

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/Souprem', icon: 'github' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/joel-brook/', icon: 'linkedin' },
  { name: 'Twitter', href: 'https://x.com/Souprem_', icon: 'twitter' },
  { name: 'Email', href: 'mailto:brook.jl@gmail.com', icon: 'email' },
];

const footerLinks = [
  { name: 'Projects', href: '/projects' },
  { name: 'Blog', href: '/blog' },
  { name: 'Resume', href: '/resume' },
  { name: 'About', href: '/about' },
];

export function Footer() {
  return (
    <footer className="mt-auto relative">
      <div className="h-20 bg-gradient-to-b from-transparent to-surface" />

      <div className="bg-surface">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="divider-accent" />

          <div className="py-16">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              {/* Brand */}
              <div className="md:col-span-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-primary/20 border border-primary/30 flex items-center justify-center">
                    <span className="font-display text-sm font-semibold text-primary">J</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">Joel Brook</h3>
                </div>
                <p className="text-muted leading-relaxed max-w-sm text-sm">
                  Computer Science at Northeastern University.
                  Building things with code, curiosity, and craft.
                </p>
              </div>

              {/* Navigation */}
              <div className="md:col-span-3">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-lichen-dim mb-5">
                  Navigate
                </h4>
                <ul className="space-y-3">
                  {footerLinks.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-muted text-sm hover:text-primary transition-colors duration-300"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social */}
              <div className="md:col-span-4">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-lichen-dim mb-5">
                  Connect
                </h4>
                <div className="flex gap-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl text-muted hover:text-primary hover:bg-primary/8 transition-all duration-300"
                      aria-label={link.name}
                    >
                      <SocialIcon icon={link.icon} />
                    </a>
                  ))}
                </div>
                <p className="mt-5 text-sm text-muted">
                  <a href="mailto:brook.jl@gmail.com" className="hover:text-primary transition-colors duration-300">
                    brook.jl@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <div className="divider mt-12 mb-8" />

            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-muted text-xs">
                &copy; {new Date().getFullYear()} Joel Brook
              </p>
              <p className="text-muted/40 text-xs font-mono">
                Next.js &middot; Tailwind &middot; Vercel
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ icon }: { icon: string }) {
  const cls = "h-5 w-5";
  switch (icon) {
    case 'github':
      return <svg className={cls} fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" /></svg>;
    case 'linkedin':
      return <svg className={cls} fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>;
    case 'twitter':
      return <svg className={cls} fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>;
    case 'email':
      return <svg className={cls} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
    default:
      return null;
  }
}
