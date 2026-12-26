import type { Release } from "@/entities/release";
import { Button } from "@/shared/ui";
import { useCart } from "../../model/useCart";

interface AddToCartButtonProps {
  release: Release;
  quantity?: number;
}

export function AddToCartButton({
  release,
  quantity = 1,
}: AddToCartButtonProps) {
  const { getQuantity, addToCart } = useCart();

  // What can still be added: stock minus what is already in the cart
  const available = release.stock - getQuantity(release.id);

  return (
    <Button
      disabled={available < quantity}
      aria-label={`Add ${release.title} to cart`}
      onClick={() => addToCart(release, quantity)}
    >
      Add to cart
    </Button>
  );
}
