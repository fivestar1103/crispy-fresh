import { MenuItem, Order, OrderDetail } from '../types'

export const MENU: MenuItem[] = [
  { name: '치킨 플레이트', price: 14800, calories: 484, protein: 44, image: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20240626_236%2F1719396152738wpXSi_JPEG%2F%25C4%25A1%25C5%25B2_%25C7%25C3%25B7%25B9%25C0%25CC%25C6%25AE.jpg' },
  { name: '허니갈릭 치킨 플레이트', price: 14800, calories: 526, protein: 39, image: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20250729_114%2F1753791381383jJfeA_JPEG%2F%25B3%25D7%25C0%25CC%25B9%25F6_%25C7%25E3%25B4%25CF%25B0%25A5%25B8%25AF_%25C4%25A1%25C5%25B2_%25C7%25C3%25B7%25B9%25C0%25CC%25C6%25AE.jpg' },
  { name: '비프 스테이크 플레이트', price: 16800, calories: 541, protein: 27, image: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20240626_297%2F1719395802008PHLf7_JPEG%2F%25BA%25F1%25C7%25C1_%25BD%25BA%25C5%25D7%25C0%25CC%25C5%25A9_%25C7%25C3%25B7%25B9%25C0%25CC%25C6%25AE.jpg' },
  { name: '이베리코 포크 플레이트', price: 16800, calories: 584, protein: 33, image: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20240626_164%2F1719396332728oUGAB_JPEG%2F%25C0%25CC%25BA%25A3%25B8%25AE%25C4%25DA_%25C6%25F7%25C5%25A9_%25C7%25C3%25B7%25B9%25C0%25CC%25C6%25AE.jpg' },
  { name: '하이프로틴 치킨 데리야끼 라이스볼', price: 13800, calories: 772, protein: 53, image: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20260222_25%2F17717615966580JtiY_JPEG%2F1000051263.jpg' },
  { name: '하이프로틴 콥샐러드볼', price: 13800, calories: 453, protein: 42, image: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20251124_269%2F1763984433204qdODj_JPEG%2FIMG_7836.jpeg' },
  { name: '저당 이탈리안 파스타볼', price: 13800, calories: 615, protein: 30, image: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20250729_80%2F1753791515348mpSFp_JPEG%2F%25B3%25D7%25C0%25CC%25B9%25F6_%25C0%25CC%25C5%25BB%25B8%25AE%25BE%25C8%25C6%25C4%25BD%25BA%25C5%25B8%25BA%25BC.jpg' },
  { name: '토마토비프스튜', price: 15500, calories: 380, protein: 19, image: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20230125_278%2F1674609930823qHxLg_PNG%2F%25C5%25E4%25B8%25B6%25C5%25E4%25BA%25F1%25C7%25C1%25BD%25BA%25C6%25A9.png' },
  { name: '멕시칸치킨 라이스볼', price: 13800, calories: 666, protein: 38, image: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20231026_20%2F1698279590339dWhvx_JPEG%2F%25C5%25A9%25B8%25AE%25BD%25BA%25C7%25C7_%25C7%25C1%25B7%25B9%25BD%25C3_%25B8%25DF%25BD%25C3%25C4%25AD_%25C4%25A1%25C5%25B2_%25B6%25F3%25C0%25CC%25BD%25BA%25BA%25BC.jpg' },
  { name: '비프스테이크 타코볼', price: 16800, calories: 599, protein: 33, image: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20241223_98%2F1734933272139A2mlL_JPEG%2F1000031475.jpg' },
  { name: '아보카도슈림프볼', price: 15800, calories: 351, protein: 22, image: 'https://search.pstatic.net/common/?autoRotate=true&quality=95&type=f320_320&src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20230125_98%2F1674609863906NTB7B_JPEG%2F6._%25BE%25C6%25BA%25B8%25C4%25AB%25B5%25B5%25BD%25B4%25B8%25B2%25C7%25C1%25BA%25BC.jpg' },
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

export const NAME_PRESETS = ['hwany', 'cayde', 'wuramasa', 'kyusulee']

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
    protein: menu.protein ?? 0,
  }
}
