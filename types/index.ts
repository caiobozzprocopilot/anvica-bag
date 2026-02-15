// Product Types
export interface Product {
  id: string
  name: string
  price: number
  description: string
  images: string[]
  colors?: ProductColor[]
  collection: string
  featured?: boolean
  slug: string
  dimensions?: ProductDimensions
  features?: string[]
  capacity?: string
  materials?: string[]
  createdAt: Date
  updatedAt: Date
}

export interface ProductColor {
  name: string
  hex: string
}

export interface ProductDimensions {
  width: string
  height: string
  depth: string
}

// Collection Types
export interface Collection {
  id: string
  name: string
  description: string
  image: string
  slug: string
  featured?: boolean
  createdAt: Date
}

// Review Types
export interface Review {
  id: string
  productId: string
  userName: string
  userImage: string
  rating: number
  comment: string
  verified?: boolean
  createdAt: Date
}

// Cart Types
export interface CartItem {
  id: string
  name: string
  price: number
  image: string
  color?: string
  quantity: number
}

// Order Types
export interface Order {
  id: string
  userId?: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  shippingAddress: Address
  billingAddress: Address
  paymentMethod: string
  stripePaymentId?: string
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  productId: string
  name: string
  price: number
  quantity: number
  color?: string
  image: string
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

export interface Address {
  fullName: string
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
  zipCode: string
  country: string
  phone: string
}

// Newsletter Types
export interface NewsletterSubscriber {
  email: string
  subscribedAt: Date
  active: boolean
}
