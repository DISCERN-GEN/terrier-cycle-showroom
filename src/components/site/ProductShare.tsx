import { useState } from "react";
import { Copy, MessageCircle, Share2 } from "lucide-react";
import type { Product } from "@/lib/catalogue";
import { productUrl } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export function ProductShare({ product }: { product: Product }) {
  const [feedback, setFeedback] = useState("");
  const title = `Terrier ${product.size} · VaVa Voom Cycles`;
  const url = productUrl(product);
  const encodedUrl = encodeURIComponent(url);
  const shares = [
    ["WhatsApp", `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`],
    ["X", `https://x.com/intent/tweet?url=${encodedUrl}&text=${encodeURIComponent(title)}`],
  ] as const;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setFeedback("Link copied.");
    } catch {
      setFeedback("Select and copy the link below.");
    }
  }

  async function shareOnDevice() {
    try {
      await navigator.share({ title, url });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setFeedback("Choose a sharing option below.");
      }
    }
  }

  return (
    <Popover onOpenChange={() => setFeedback("")}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="min-h-11 rounded-full"
          aria-label={`Share Terrier ${product.size}`}
        >
          <Share2 aria-hidden /> Share
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        aria-label={`Share Terrier ${product.size}`}
        className="w-59 space-y-1 p-2"
      >
        {typeof navigator !== "undefined" && typeof navigator.share === "function" && (
          <Button
            type="button"
            variant="ghost"
            onClick={() => void shareOnDevice()}
            className="w-full justify-start"
          >
            <Share2 aria-hidden /> Device share menu
          </Button>
        )}
        {shares.map(([label, href]) => (
          <Button key={label} asChild variant="ghost" className="min-h-11 w-full justify-start">
            <a href={href} target="_blank" rel="noopener noreferrer">
              {label === "WhatsApp" && <MessageCircle aria-hidden />}
              Share on {label}
            </a>
          </Button>
        ))}
        <Button
          type="button"
          variant="ghost"
          onClick={() => void copyLink()}
          className="min-h-11 w-full justify-start"
        >
          <Copy aria-hidden /> Copy link
        </Button>
        <p role="status" className="px-3 text-xs text-muted-foreground">
          {feedback}
        </p>
        {feedback === "Select and copy the link below." && (
          <input
            readOnly
            value={url}
            aria-label="Product link"
            onFocus={(event) => event.currentTarget.select()}
            className="w-full rounded-sm border p-2 text-xs"
          />
        )}
      </PopoverContent>
    </Popover>
  );
}
