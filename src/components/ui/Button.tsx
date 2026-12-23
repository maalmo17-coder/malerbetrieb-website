import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, type IconName } from "./Icon";

type Variant = "primary" | "secondary" | "outline" | "outline-light" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  // Orange mit dunkelblauem Text: Kontrast ≈ 6.2:1 (weißer Text wäre zu schwach).
  primary:
    "bg-orange-500 text-navy-900 shadow-[0_8px_24px_-10px_rgb(240_127_45/0.7)] hover:bg-orange-400",
  secondary: "bg-navy-800 text-white hover:bg-navy-700",
  outline:
    "border border-navy-800/20 text-navy-800 hover:border-navy-800/40 hover:bg-navy-50",
  "outline-light": "border border-white/40 text-white hover:border-white hover:bg-white/10",
  ghost: "text-navy-800 hover:bg-navy-50",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm gap-2",
  md: "h-12 px-6 text-[0.95rem] gap-2",
  lg: "h-14 px-7 text-base gap-2.5",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  iconPosition?: "start" | "end";
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps & { href: string } & Omit<
    ComponentProps<"a">,
    keyof CommonProps | "href"
  >;
type ButtonAsButton = CommonProps & { href?: undefined } & Omit<
    ComponentProps<"button">,
    keyof CommonProps
  >;

export type ButtonProps = ButtonAsLink | ButtonAsButton;

/** Interne Pfade nutzen next/link, tel:/mailto:/externe Links ein normales <a>. */
function isInternal(href: string) {
  return href.startsWith("/") || href.startsWith("#");
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
}: Pick<CommonProps, "variant" | "size" | "fullWidth" | "className">) {
  return cn(
    "group/btn inline-flex shrink-0 items-center justify-center rounded-full font-semibold whitespace-nowrap",
    "transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-(--ease-soft)",
    "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    fullWidth && "w-full",
    className,
  );
}

export function Button(props: ButtonProps) {
  const {
    variant,
    size,
    icon,
    iconPosition = "end",
    fullWidth,
    className,
    children,
    ...rest
  } = props;

  const classes = buttonClasses({ variant, size, fullWidth, className });
  const content = (
    <>
      {icon && iconPosition === "start" && <Icon name={icon} className="size-[1.15em]" />}
      <span>{children}</span>
      {icon && iconPosition === "end" && (
        <Icon
          name={icon}
          className="size-[1.15em] transition-transform duration-300 ease-(--ease-soft) group-hover/btn:translate-x-1"
        />
      )}
    </>
  );

  if (rest.href !== undefined) {
    const { href, ...anchorProps } = rest as ButtonAsLink;
    if (isInternal(href)) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {content}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const { type = "button", ...buttonProps } = rest as ButtonAsButton;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
