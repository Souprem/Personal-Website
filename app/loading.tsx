export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block w-8 h-8 border border-primary/30 border-t-primary rounded-full animate-spin" />
        <p className="mt-4 text-xs tracking-widest text-muted/40 uppercase">Loading</p>
      </div>
    </div>
  );
}
