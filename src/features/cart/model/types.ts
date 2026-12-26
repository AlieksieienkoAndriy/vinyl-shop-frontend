export interface CartItem {
  releaseId: string;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

// Discriminated union: the `type` field tells TypeScript which fields are present
export type CartAction =
  | { type: "add"; releaseId: string; quantity: number; stock: number }
  | { type: "setQuantity"; releaseId: string; quantity: number; stock: number }
  | { type: "remove"; releaseId: string }
  | { type: "clear" };
