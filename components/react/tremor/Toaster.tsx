// Upstream: https://github.com/tremorlabs/tremor/blob/ca4d588f47820ff3d514d37fa4ee08a4222dec11/src/components/Toast/Toaster.tsx
// Upstream blob SHA: 22769a4e66849b1fb746f1b5b3a5aa5611947d53
// License: Apache-2.0 — see licenses/tremor-Apache-2.0.txt
// Tremor Toaster [v0.0.0]

"use client"

import { useToast } from "../../hooks/useToast"
import { Toast, ToastProvider, ToastViewport } from "./Toast.tsx"

const Toaster = () => {
  const { toasts } = useToast()

  return (
    <ToastProvider swipeDirection="right">
      {toasts.map(({ id, ...props }) => {
        return <Toast key={id} {...props} />
      })}
      <ToastViewport />
    </ToastProvider>
  )
}

export { Toaster }
