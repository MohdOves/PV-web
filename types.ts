
export type Category = 'Pizza' | 'Pasta' | 'Salads' | 'Desserts' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  popular?: boolean;
  dietary?: ('Vegetarian' | 'Vegan' | 'Gluten-Free' | 'Spicy')[];
  options?: {
    name: string;
    choices: { name: string; extraPrice: number }[];
  }[];
}

export interface CartItem extends MenuItem {
  cartId: string;
  quantity: number;
  selectedOptions: Record<string, string>;
  totalItemPrice: number;
}

export interface OrderState {
  cart: CartItem[];
  isCartOpen: boolean;
  selectedCategory: Category;
  searchQuery: string;
}
