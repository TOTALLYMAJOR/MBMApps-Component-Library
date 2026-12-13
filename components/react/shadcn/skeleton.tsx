// Upstream: https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/skeleton.tsx
// Upstream blob SHA: a1ceb0545be73aa39a336271ecb69ed6aa69a64d
// License: MIT — see licenses/shadcn-ui-MIT.txt
import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-accent", className)}
      {...props}
    />
  )
}

export { Skeleton }
