export default function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-6">

      <div className="h-8 w-64 rounded bg-slate-200" />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {[1, 2, 3, 4].map((item) => (

          <div
            key={item}
            className="h-36 rounded-2xl bg-slate-200"
          />

        ))}

      </div>

    </div>
  );
}