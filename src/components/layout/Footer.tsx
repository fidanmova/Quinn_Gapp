import { cacheLife } from 'next/cache';
import Link from 'next/link';

import { Logo } from '@/components/ui/Logo';
import type { SiteSettings, SocialPlatform } from '@/types/content';

import { NewsletterForm } from './NewsletterForm';

const socialLabels: Record<SocialPlatform, string> = {
  linkedin: 'LinkedIn',
  instagram: 'Instagram',
  x: 'X',
  vimeo: 'Vimeo',
  youtube: 'YouTube',
  dribbble: 'Dribbble',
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
  const { contact, newsletter } = settings;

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
          {contact && (
            <address className="not-italic">
              <h2 className="mb-5 text-label text-muted">Contact</h2>
              <ul className="space-y-3">
                <li>
                  <a href={`mailto:${contact.email}`} className={linkClasses}>
                    {contact.email}
                  </a>
                </li>
                {contact.phone && (
                  <li>
                    <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`} className={linkClasses}>
                      {contact.phone}
                    </a>
                  </li>
                )}
                {contact.address && (
                  <li className="whitespace-pre-line text-muted">{contact.address}</li>
                )}
              </ul>
            </address>
          )}
          {settings.socialLinks.length > 0 && (
            <div>
              <h2 className="mb-5 text-label text-muted">Follow</h2>
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {settings.socialLinks.map((social) => (
                  <li key={social.url}>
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
          <h2 className="mb-3 text-label text-muted">{newsletter?.heading ?? 'Newsletter'}</h2>
          {newsletter?.text && <p className="mb-2 text-muted">{newsletter.text}</p>}
          <NewsletterForm />
        </div>
      </div>

      <div className="container-page">
        <div className="flex flex-col gap-4 border-t border-divider py-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {settings.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {settings.legalLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClasses}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href="#main" className={linkClasses}>
                Back to top ↑
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
