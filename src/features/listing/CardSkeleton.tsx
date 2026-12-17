export const CardSkeleton = () => (
  <li className="overflow-hidden rounded-slip bg-white">
    <div className="skeleton aspect-square" />
    <div className="flex flex-col gap-2.5 p-4">
      <div className="skeleton h-3 w-1/3 rounded-tag" />
      <div className="skeleton h-5 w-4/5 rounded-tag" />
      <div className="skeleton h-6 w-1/2 rounded-tag" />
      <div className="skeleton mt-6 h-11 rounded-tag" />
    </div>
  </li>
)
