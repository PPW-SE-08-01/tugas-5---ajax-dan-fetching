// Watermark: NIM: 103122400018 | Nama: Muhammad Rasyid Ridho
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const Card = forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border border-line-strong bg-surface text-foreground",
      className
    )}
    {...props}
  />
));
Card.displayName = "Card";

export { Card };
