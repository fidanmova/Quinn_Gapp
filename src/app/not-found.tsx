import { SiteShell } from '@/components/layout/SiteShell';
import { Cta } from '@/components/ui/Cta';
import { Section } from '@/components/ui/Section';

export default function NotFound() {
  return (
    <SiteShell>
      <Section tone="light" className="flex min-h-[70vh] items-center pt-32 pb-24">
        <div className="container-page">
          <p className="text-display text-accent">404</p>
          <h1 className="mt-8 font-serif text-headline-lg font-semibold">Page not found.</h1>
          <p className="mt-6 max-w-prose text-lead text-muted">
            The page you’re looking for doesn’t exist or has been moved.
          </p>
          <Cta href="/" className="mt-10">
            Back to home
          </Cta>
        </div>
      </Section>
    </SiteShell>
  );
}
