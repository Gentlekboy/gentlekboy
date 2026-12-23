export default function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center rounded-full bg-accent-subtle px-3 py-1 text-xs font-medium leading-5 text-accent">
      {children}
    </span>
  );
}

export function TagList({ tags, label }: { tags: string[]; label: string }) {
  return (
    <ul className="mt-2 flex flex-wrap" aria-label={label}>
      {tags.map((tag) => (
        <li key={tag} className="mr-1.5 mt-2">
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  );
}
