import { Skeleton, Spinner } from "@tinyui/react";

export function Rows() {
  return (
    <div aria-busy className="w-full max-w-md divide-y divide-line">
      {[40, 56, 32].map((w) => (
        <div key={w} className="flex h-11 items-center gap-2.5">
          <Skeleton className="size-4" />
          <span style={{ width: `${w}%` }}><Skeleton /></span>
          <Skeleton className="ml-auto w-16" />
        </div>
      ))}
    </div>
  );
}

export function Spinning() {
  return <Spinner label="Loading" className="size-4 text-ink-3" />;
}
