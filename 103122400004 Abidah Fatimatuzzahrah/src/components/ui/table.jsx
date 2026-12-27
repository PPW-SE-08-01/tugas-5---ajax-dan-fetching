// Komponen Table dari shadcn/ui
import { cn } from "@/lib/utils";

export function Table({ className, ...props }) {
  return (
    <div className="relative w-full overflow-x-auto">
      <table className={cn("w-full caption-bottom text-sm", className)} {...props} />
    </div>
  );
}
export function TableHeader({ className, ...props }) {
  return <thead className={cn("[&_tr]:border-b", className)} {...props} />;
}
export function TableBody({ className, ...props }) {
  return <tbody className={cn("[&_tr:last-child]:border-0", className)} {...props} />;
}
export function TableRow({ className, ...props }) {
  return <tr className={cn("border-b border-slate-200 transition-colors hover:bg-slate-50", className)} {...props} />;
}
export function TableHead({ className, ...props }) {
  return <th className={cn("h-11 whitespace-nowrap px-4 text-left align-middle font-medium text-slate-500", className)} {...props} />;
}
export function TableCell({ className, ...props }) {
  return <td className={cn("whitespace-nowrap px-4 py-3 align-middle", className)} {...props} />;
}
