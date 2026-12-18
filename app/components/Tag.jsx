function Tag({ text, compact = false }) {
  const size = compact
    ? "mx-auto mt-1 w-fit px-2 text-[11px] uppercase sm:text-sm"
    : "w-full px-3 text-sm sm:text-base";

  return (
    <div className={`bg-[#111] py-1 rounded-sm ${size}`}>
      <p
        style={{
          WebkitTextFillColor: "transparent",
          WebkitBackgroundClip: "text",
        }}
        className={`bg-linear-65 from-purple-500 from-5% via-pink-500 to-orange-500 to-90% font-bold tracking-wider ${compact ? "" : "animate-pulse"}`}
      >
        {text}
      </p>
    </div>
  );
}

export default Tag;
