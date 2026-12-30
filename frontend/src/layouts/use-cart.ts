import { useOutletContext } from 'react-router'

export interface Cart {
  /** How many of each product are in the cart, by product id. */
  quantities: Record<string, number>
  setQuantity: (productId: string, quantity: number) => void
}

/** Lives in the page for now: the cart is empty again after a refresh. */
export const useCart = () => useOutletContext<Cart>()
