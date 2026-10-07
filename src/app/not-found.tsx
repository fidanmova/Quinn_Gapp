import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

export default function NotFound() {
  return (
    <main className="container-page flex flex-1 flex-col items-start justify-center gap-6 py-24">
      <Typography variant="overline" component="p" className="text-muted">
        404
      </Typography>
      <Typography variant="h2" component="h1">
        Page not found
      </Typography>
      <Typography className="max-w-prose text-muted">
        The page you’re looking for doesn’t exist or has been moved.
      </Typography>
      <Button href="/" variant="contained">
        Back to home
      </Button>
    </main>
  );
}
