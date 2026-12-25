// Watermark: NIM: 103122400018 | Nama: Muhammad Rasyid Ridho
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-foreground text-background border border-line-strong hover:bg-background hover:text-foreground",
  outline:
    "bg-transparent text-foreground border border-line-strong hover:bg-foreground hover:text-background",
};

const sizes = {
  default: "h-10 px-4 py-2 text-sm",
  sm: "h-8 px-3 py-1 text-xs",
};

const Button = forwardRef(
  ({ className, variant = "primary", size = "default", ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-md font-bold whitespace-nowrap transition-colors focus:outline-none focus:ring-1 focus:ring-line-strong disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button };
