import { type HTMLAttributes, forwardRef } from "react";

import { cn } from "@/lib/utils";

export const Section = forwardRef<HTMLElement, HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => (
    <section ref={ref} className={cn("py-12 sm:py-16 lg:py-24", className)} {...props} />
  ),
);
Section.displayName = "Section";
