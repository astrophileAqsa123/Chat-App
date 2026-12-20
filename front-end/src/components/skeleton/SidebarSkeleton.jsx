const SidebarSkeleton = () => {
  const rows = Array(8).fill(null);

  return (
    <aside className="flex h-full w-full shrink-0 flex-col md:w-80 md:border-r md:border-base-300">
      <div className="px-4 pt-4 pb-3">
        <div className="skeleton h-7 w-24" />
      </div>
      <div className="px-4 pb-3">
        <div className="skeleton h-10 w-full rounded-lg" />
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-2">
        {rows.map((_, idx) => (
          <div key={idx} className="flex w-full items-center gap-3 px-3 py-2.5">
            <div className="skeleton size-11 shrink-0 rounded-full" />
            <div className="min-w-0 flex-1">
              <div className="skeleton mb-2 h-4 w-32" />
              <div className="skeleton h-3 w-16" />
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default SidebarSkeleton;
