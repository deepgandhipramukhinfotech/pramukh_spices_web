/** Lightweight placeholder shown while a product, recipe or article page loads. */
export function PageSkeleton() {
  return (
    <div className="container-page grid animate-pulse gap-10 py-12 lg:grid-cols-2" aria-busy="true" aria-label="Loading">
      <div className="aspect-square rounded-[2rem] bg-blush" />
      <div className="space-y-4 pt-4">
        <div className="h-3 w-24 rounded bg-blush" />
        <div className="h-9 w-2/3 rounded bg-blush" />
        <div className="h-4 w-full rounded bg-blush" />
        <div className="h-4 w-5/6 rounded bg-blush" />
        <div className="h-10 w-48 rounded-full bg-blush" />
      </div>
    </div>
  );
}
