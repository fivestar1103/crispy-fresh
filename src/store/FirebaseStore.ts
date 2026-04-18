import {
  collection,
  doc,
  setDoc,
  addDoc,
  deleteDoc,
  updateDoc,
  onSnapshot,
  serverTimestamp,
  query,
  orderBy,
  Unsubscribe,
  getDoc,
} from 'firebase/firestore'
import { db } from '../lib/firebase'
import { Order, RoomData } from '../types'

function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let code = ''
  for (let i = 0; i < 5; i++) {
    code += chars[Math.floor(Math.random() * chars.length)]
  }
  return code
}

class FirebaseStore {
  private unsubs: Unsubscribe[] = []

  async createRoom(): Promise<string> {
    const roomId = generateRoomCode()
    await setDoc(doc(db, 'rooms', roomId), {
      isTakeout: true,
      createdAt: serverTimestamp(),
    })
    return roomId
  }

  async addOrder(roomId: string, order: Omit<Order, 'id'>): Promise<void> {
    await addDoc(collection(db, 'rooms', roomId, 'orders'), {
      name: order.name,
      menuIndex: order.menuIndex,
      addonIndices: order.addonIndices,
      createdAt: serverTimestamp(),
    })
  }

  async removeOrder(roomId: string, orderId: string): Promise<void> {
    await deleteDoc(doc(db, 'rooms', roomId, 'orders', orderId))
  }

  async updateOrder(
    roomId: string,
    orderId: string,
    patch: { name: string; menuIndex: number; addonIndices: number[] }
  ): Promise<void> {
    await updateDoc(doc(db, 'rooms', roomId, 'orders', orderId), patch)
  }

  async setTakeout(roomId: string, isTakeout: boolean): Promise<void> {
    await updateDoc(doc(db, 'rooms', roomId), { isTakeout })
  }

  subscribe(roomId: string, callback: (data: RoomData) => void): void {
    this.unsubscribe()

    let currentRoom: { isTakeout: boolean } = { isTakeout: true }
    let currentOrders: Order[] = []

    const emit = () => callback({ isTakeout: currentRoom.isTakeout, orders: currentOrders })

    const roomRef = doc(db, 'rooms', roomId)

    // Ensure room doc exists
    getDoc(roomRef).then((snap) => {
      if (!snap.exists()) {
        setDoc(roomRef, { isTakeout: true, createdAt: serverTimestamp() })
      }
    })

    const unsubRoom = onSnapshot(roomRef, (snap) => {
      if (snap.exists()) {
        currentRoom = snap.data() as { isTakeout: boolean }
      }
      emit()
    })

    const ordersQuery = query(
      collection(db, 'rooms', roomId, 'orders'),
      orderBy('createdAt', 'asc')
    )

    const unsubOrders = onSnapshot(ordersQuery, (snap) => {
      currentOrders = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
        createdAt: d.data().createdAt?.toMillis?.() ?? Date.now(),
      })) as Order[]
      emit()
    })

    this.unsubs = [unsubRoom, unsubOrders]
  }

  unsubscribe(): void {
    this.unsubs.forEach((u) => u())
    this.unsubs = []
  }
}

export const store = new FirebaseStore()
