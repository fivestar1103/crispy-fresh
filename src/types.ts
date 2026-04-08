export interface MenuItem {
  name: string
  price: number
  calories: number
}

export interface Order {
  id: string
  name: string
  menuIndex: number
  addonIndices: number[]
  createdAt: number
}

export interface RoomData {
  isTakeout: boolean
  orders: Order[]
}

export interface OrderDetail {
  name: string
  menuName: string
  addonNames: string[]
  price: number
  calories: number
}
