import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "~/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        Invitational:
          "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90 pb-1",
        MajorEvent:
          "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60 pb-1",
        BlueRibbon:
          "border-transparent bg-blue-500 text-white [a&]:hover:bg-blue-600 focus-visible:ring-blue-300 dark:bg-blue-400 dark:[a&]:hover:bg-blue-500 dark:focus-visible:ring-blue-500/40 pb-1",
        RankingEvent:
          "border-transparent bg-green-600 text-white [a&]:hover:bg-green-700 focus-visible:ring-green-400 dark:bg-green-500 dark:[a&]:hover:bg-green-600 dark:focus-visible:ring-green-500/40 pb-1",
        Qualifier:
          "border-transparent bg-purple-800 text-white [a&]:hover:bg-purple-900 focus-visible:ring-purple-500 dark:bg-purple-700 dark:[a&]:hover:bg-purple-800 dark:focus-visible:ring-purple-500/40 pb-1",
      },
    },
    defaultVariants: {
      variant: "Invitational",
    },
  }
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span";

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
