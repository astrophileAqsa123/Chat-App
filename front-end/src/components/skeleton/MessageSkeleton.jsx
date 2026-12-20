const MessageSkeleton = () => {
  const rows = Array(6).fill(null);

  return (
    <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-3 py-4 sm:px-5">
      {rows.map((_, idx) => (
        <div key={idx} className={`flex ${idx % 2 === 0 ? "justify-start" : "justify-end"}`}>
          <div
            className={`skeleton h-14 rounded-2xl ${
              idx % 3 === 0 ? "w-48 sm:w-64" : "w-36 sm:w-48"
            }`}
          />
        </div>
      ))}
    </div>
  );
};

export default MessageSkeleton;
