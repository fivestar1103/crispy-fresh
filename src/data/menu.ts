import { MenuItem, Order, OrderDetail } from '../types'

export const MENU: MenuItem[] = [
  { name: '치킨 플레이트', price: 14800, calories: 484 },
  { name: '허니갈릭 치킨 플레이트', price: 14800, calories: 526 },
  { name: '비프 스테이크 플레이트', price: 16800, calories: 541 },
  { name: '이베리코 포크 플레이트', price: 16800, calories: 584 },
  { name: '하이프로틴 치킨 데리야끼 라이스볼', price: 13800, calories: 772 },
  { name: '하이프로틴 콥샐러드볼', price: 13800, calories: 453 },
  { name: '저당 이탈리안 파스타볼', price: 13800, calories: 615 },
  { name: '토마토비프스튜', price: 15500, calories: 380 },
  { name: '멕시칸치킨 라이스볼', price: 13800, calories: 666 },
  { name: '비프스테이크 타코볼', price: 16800, calories: 599 },
  { name: '아보카도슈림프볼', price: 15800, calories: 351 },
]

export const ADDONS: MenuItem[] = [
  { name: '비프스테이크', price: 8000, calories: 221 },
  { name: '닭가슴살', price: 5000, calories: 164 },
  { name: '이베리코포크', price: 8000, calories: 264 },
  { name: '슈림프', price: 5000, calories: 119 },
  { name: '과카몰리', price: 2000, calories: 72 },
  { name: '두부 허머스', price: 2000, calories: 126 },
  { name: '아보카도 하프', price: 3000, calories: 160 },
  { name: '구운야채', price: 3000, calories: 150 },
  { name: '브레드슬라이스', price: 1500, calories: 92 },
  { name: '연어', price: 7000, calories: 75 },
  { name: '참치', price: 6000, calories: 74 },
]

export const NAME_PRESETS = ['hwany', 'cayde', 'wuramasa']

export function calcOrderDetail(order: Order, isTakeout: boolean): OrderDetail {
  const menu = MENU[order.menuIndex]
  const menuPrice = isTakeout ? menu.price * 0.8 : menu.price
  const addonPrice = order.addonIndices.reduce((sum, i) => sum + ADDONS[i].price, 0)
  const addonCalories = order.addonIndices.reduce((sum, i) => sum + ADDONS[i].calories, 0)

  return {
    name: order.name,
    menuName: menu.name,
    addonNames: order.addonIndices.map((i) => ADDONS[i].name),
    price: menuPrice + addonPrice,
    calories: menu.calories + addonCalories,
  }
}
