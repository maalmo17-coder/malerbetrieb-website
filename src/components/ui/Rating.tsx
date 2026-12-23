import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

type RatingProps = { value: number; max?: number; className?: string };

export function Rating({ value, max = 5, className }: RatingProps) {
  return (
    <div
      role="img"
      aria-label={`${value} von ${max} Sternen`}
      className={cn("flex gap-0.5 text-orange-500", className)}
    >
      {Array.from({ length: max }, (_, i) => (
        <Icon
          key={i}
          name="star"
          className={cn("size-4", i >= value && "text-slate-300")}
        />
      ))}
    </div>
  );
}
