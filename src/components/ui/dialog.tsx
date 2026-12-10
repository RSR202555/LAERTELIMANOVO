import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ComponentProps, ForwardedRef } from "react";
import { cn } from "../../lib/utils";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogPortal = DialogPrimitive.Portal;

export function DialogOverlay({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Overlay> & { ref?: ForwardedRef<HTMLDivElement> }) {
  return (
    <DialogPrimitive.Overlay
      className={cn(
        "dialog-overlay fixed inset-0 z-[var(--z-modal-backdrop)] bg-[#020A20]/70 backdrop-blur-[6px]",
        className,
      )}
      {...props}
    />
  );
}

export function DialogContent({
  className,
  children,
  ...props
}: ComponentProps<typeof DialogPrimitive.Content> & { ref?: ForwardedRef<HTMLDivElement> }) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        className={cn(
          "dialog-content fixed left-1/2 top-1/2 z-[var(--z-modal)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-[#38BDF8]/25 bg-[#061B49]/95 p-6 text-white shadow-[0_32px_64px_-16px_rgba(2,10,32,0.85)] backdrop-blur-xl sm:p-8 focus:outline-none",
          className,
        )}
        {...props}
      >
        {children}
        <DialogPrimitive.Close asChild>
          <button
            type="button"
            aria-label="Fechar"
            className="absolute right-4 top-4 inline-flex size-10 items-center justify-center rounded-full text-white/60 transition-[color,background-color] duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

export function DialogSheet({
  className,
  children,
  ...props
}: ComponentProps<typeof DialogPrimitive.Content> & { ref?: ForwardedRef<HTMLDivElement> }) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        className={cn(
          "dialog-sheet fixed inset-y-0 right-0 z-[var(--z-modal)] flex h-full w-[88%] max-w-sm flex-col overflow-y-auto border-l border-[#38BDF8]/20 bg-[#051842]/95 p-6 text-white shadow-[0_32px_64px_-16px_rgba(2,10,32,0.85)] backdrop-blur-xl focus:outline-none",
          className,
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

export function DialogTitle({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      className={cn(
        "pr-10 text-xl font-semibold leading-snug tracking-[-0.02em] text-white",
        className,
      )}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      className={cn("mt-2 text-sm leading-relaxed text-white/75", className)}
      {...props}
    />
  );
}