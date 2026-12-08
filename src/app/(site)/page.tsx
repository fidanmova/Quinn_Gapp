import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { Reveal } from '@/components/animations/Reveal';
import { siteConfig } from '@/config/site';

/**
 * Placeholder home page for the project foundation. It exercises Tailwind,
 * MUI, the design tokens and the animation system together. Replace it when
 * real pages are built.
 */
export default function HomePage() {
  return (
    <main className="container-page flex flex-1 flex-col justify-center py-24">
      <Reveal staggerChildren className="flex max-w-2xl flex-col items-start gap-6">
        <Reveal>
          <Typography variant="overline" component="p" className="text-secondary">
            Foundation ready
          </Typography>
        </Reveal>
        <Reveal>
          <Typography variant="h1">{siteConfig.name}</Typography>
        </Reveal>
        <Reveal>
          <Typography variant="subtitle1" component="p" className="text-muted">
            Next.js, Tailwind CSS, Material UI, Sanity, Motion and GSAP are configured.
          </Typography>
        </Reveal>
        <Reveal className="flex flex-wrap gap-3">
          <Button href="/studio" variant="contained" size="large">
            Open Studio
          </Button>
        </Reveal>
      </Reveal>
    </main>
  );
}
