export const BagSkeleton = ({ rows }: { rows: number }) => (
  <div aria-busy className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_24rem] lg:gap-10">
    <span className="sr-only" role="status">
      Fetching your bag
    </span>
    <div className="rounded-slip bg-white px-4 sm:px-6">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex gap-4 py-5 sm:gap-6">
          <div className="skeleton size-24 rounded-slip sm:size-32" />
          <div className="flex-1 space-y-3 pt-2">
            <div className="skeleton h-5 w-2/3 rounded-tag" />
            <div className="skeleton h-4 w-1/3 rounded-tag" />
            <div className="skeleton h-11 w-32 rounded-tag" />
          </div>
        </div>
      ))}
    </div>
    <div className="skeleton h-72 rounded-slip" />
  </div>
)
