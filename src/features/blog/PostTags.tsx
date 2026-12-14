export function PostTags({ tags }: { tags: readonly string[] }) {
  return (
    <div
      className="mt-10 pt-6 border-t border-line flex flex-wrap items-center gap-2"
      data-reveal="fade-in"
    >
      <span className="text-xs font-bold text-muted uppercase flex items-center gap-1 mr-2">
        <span>Tags:</span>
      </span>
      {tags.map((tag) => (
        <span
          key={tag}
          className="px-2.5 py-1 rounded-md bg-surface border border-line text-xs text-muted font-medium"
        >
          #{tag}
        </span>
      ))}
    </div>
  );
}
