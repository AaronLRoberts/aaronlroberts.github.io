import { Dialog, DialogPortal, DialogOverlay } from "@/components/ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { X } from "lucide-react";
import type { Media } from "@/data/portfolio";

export const ImageLightbox = ({
  image,
  onClose,
}: {
  image: Media | null;
  onClose: () => void;
}) => {
  return (
    <Dialog open={!!image} onOpenChange={(o) => !o && onClose()}>
      <DialogPortal>
        <DialogOverlay className="bg-foreground/85 backdrop-blur-sm" />
        <DialogPrimitive.Content
          className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 max-w-[95vw] max-h-[95vh] outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
          onClick={onClose}
        >
          <VisuallyHidden>
            <DialogPrimitive.Title>{image?.alt ?? "Image"}</DialogPrimitive.Title>
          </VisuallyHidden>
          {image && (
            <div className="relative inline-block">
              <img
                src={image.src}
                alt={image.alt}
                className="block max-w-[95vw] max-h-[95vh] w-auto h-auto"
                onClick={(e) => e.stopPropagation()}
              />
              <DialogPrimitive.Close
                className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-paper text-foreground border border-foreground/20 shadow-md flex items-center justify-center hover:bg-ember hover:text-paper hover:border-ember transition-colors focus:outline-none focus:ring-2 focus:ring-ember"
                aria-label="Close image"
              >
                <X className="w-4 h-4" />
              </DialogPrimitive.Close>
            </div>
          )}
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
};
