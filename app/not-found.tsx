import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/[0.03] rounded-[40%_60%_55%_45%/50%_45%_55%_50%] blur-[80px]" />

      <div className="mx-auto max-w-6xl px-6 lg:px-8 relative">
        <div className="text-center">
          <span className="font-display text-[8rem] md:text-[12rem] font-semibold text-border/50 leading-none block select-none">
            404
          </span>
          <h2 className="font-display text-2xl font-semibold text-foreground mb-4 -mt-6">
            Overgrown path
          </h2>
          <p className="text-muted mb-10 max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been reclaimed by nature.
          </p>
          <div className="flex gap-3 justify-center">
            <Button href="/">Go Home</Button>
            <Button href="/blog" variant="outline">Read Blog</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
