export interface ICreateOrder {
  deliveryId: number
  basketId: string
  shippingAddress:IShippingAddress
}

export interface IShippingAddress {
  firstName: string
  lastName: string
  city: string
  zipCode: string
  street: string
  state: string
  id?:number
}

export interface IOrder {
  id: number
  buyerEmail: string
  subTotal: number
  orderDate: string
  total: number
  shippingAddress: IShippingAddress
  deliveryWay: string
  orderItems: IOrderItem[]
  status: string
}

export interface IOrderItem {
  productItemId: number
  productImage: string
  productName: string
  price: number
  quantity: number
}
