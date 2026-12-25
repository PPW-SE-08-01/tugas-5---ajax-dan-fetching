// Watermark: NIM: 103122400018 | Nama: Muhammad Rasyid Ridho
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const Input = forwardRef(({ className, type = "text", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "flex h-10 w-full rounded-md border border-line bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted transition-colors focus:outline-none focus:border-line-strong disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";

export { Input };
