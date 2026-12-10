import { cacheLife } from 'next/cache';
import Link from 'next/link';

import { Cta } from '@/components/ui/Cta';
import { Logo } from '@/components/ui/Logo';
import { CONTACT_ANCHOR } from '@/config/sections';
import type { SiteSettings, SocialPlatform } from '@/types/content';

const socialLabels: Record<SocialPlatform, string> = {
  instagram: 'Instagram',
  vimeo: 'Vimeo',
  linkedin: 'LinkedIn',
  x: 'X (Twitter)',
  facebook: 'Facebook',
};

async function getCurrentYear() {
  'use cache';
  cacheLife('days');
  return new Date().getFullYear();
}

const linkClasses =
  'underline-offset-[6px] decoration-accent decoration-2 transition-colors hover:underline focus-visible:underline';

export async function Footer({ settings }: { settings: SiteSettings }) {
  const year = await getCurrentYear();
  const { contact, message } = settings;

  return (
    <footer data-header-tone="light" className="light border-t border-divider bg-background">
      <div className="container-page grid-editorial gap-y-14 pt-20 pb-14 md:pt-28">
        <div className="col-span-12 lg:col-span-4">
          <Link href="/" aria-label={`${settings.name} — home`} className="inline-block">
            <Logo name={settings.name} />
          </Link>
          {settings.footerStatement && (
            <p className="mt-6 max-w-sm font-serif text-title-sm text-pretty">
              {settings.footerStatement}
            </p>
          )}
        </div>

        <nav aria-label="Footer" className="col-span-6 md:col-span-3 lg:col-span-2">
          <h2 className="mb-5 text-label text-muted">Studio</h2>
          <ul className="space-y-3">
            {settings.footerNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClasses}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="col-span-6 space-y-10 md:col-span-4 lg:col-span-3">
          {/* Target of the menu's Contact item (`#contact`). */}
          <address id={CONTACT_ANCHOR} className="scroll-mt-28 not-italic">
            <h2 className="mb-5 text-label text-muted">Contact</h2>
            {contact.length > 0 && (
              <ul className="space-y-3">
                {contact.map((line) => (
                  <li key={line.id} className="whitespace-pre-line">
                    {line.parts.map((part, index) =>
                      part.href ? (
                        <a
                          key={index}
                          href={part.href}
                          className={linkClasses}
                          {...(part.href.startsWith('http')
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                        >
                          {part.text}
                        </a>
                      ) : (
                        part.text
                      ),
                    )}
                  </li>
                ))}
              </ul>
            )}
          </address>
          {settings.socialLinks.length > 0 && (
            <div>
              <h2 className="mb-5 text-label text-muted">Follow</h2>
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {settings.socialLinks.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClasses}
                    >
                      {socialLabels[social.platform]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="col-span-12 md:col-span-5 lg:col-span-3">
          <h2 className="mb-3 text-label text-muted">{message.heading}</h2>
          {message.text && <p className="text-pretty text-muted">{message.text}</p>}
          {message.href && (
            <Cta href={message.href} className="mt-6">
              {message.button}
            </Cta>
          )}
        </div>
      </div>

      <div className="container-page">
        <div className="flex flex-col gap-4 border-t border-divider py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {settings.name}. All rights reserved.
          </p>
          <a href="#main" className={linkClasses}>
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
