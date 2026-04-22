export type { User, UserPublic, RegisterInput, LoginInput, JwtPayload } from "./user";
export type {
  Product,
  ProductImage,
  ProductCategory,
  ProductInput,
} from "./product";
export { PRODUCT_CATEGORIES } from "./product";
export type {
  Order,
  OrderItem,
  OrderStatus,
  ShippingAddress,
  CreateOrderInput,
} from "./order";
export { ORDER_STATUSES } from "./order";

/* ── Shared API response wrappers ── */
export interface ApiSuccess<T = unknown> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiError {
  success: false;
  error: string;
}

export type ApiResponse<T = unknown> = ApiSuccess<T> | ApiError;

/* ── Cart item (used in Zustand store) ── */
export interface CartItem {
  _id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  quantity: number;
  stock: number;
}