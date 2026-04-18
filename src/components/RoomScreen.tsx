import { useState, useEffect } from 'react'
import { store } from '../store/FirebaseStore'
import { RoomData, Order } from '../types'
import { calcOrderDetail } from '../data/menu'
import { formatPrice } from '../utils/format'
import OrderModal from './OrderModal'
import { toast } from './Toast'

interface Props {
  roomId: string
  onLeave: () => void
}

export default function RoomScreen({ roomId, onLeave }: Props) {
  const [data, setData] = useState<RoomData | null>(null)
  const [showModal, setShowModal] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)

  useEffect(() => {
    store.subscribe(roomId, setData)
    return () => store.unsubscribe()
  }, [roomId])

  if (!data) {
    return (
      <div className="min-h-dvh flex items-center justify-center">
        <span className="text-sm text-neutral-400">불러오는 중…</span>
      </div>
    )
  }

  const { isTakeout, orders } = data
  const details = orders.map((o) => calcOrderDetail(o, isTakeout))
  const totalPrice = details.reduce((s, d) => s + d.price, 0)
  const totalProtein = details.reduce((s, d) => s + d.protein, 0)

  const handleToggle = (val: boolean) => {
    store.setTakeout(roomId, val)
  }

  const handleSubmitOrder = (name: string, menuIndex: number, addonIndices: number[]) => {
    if (editingId) {
      store.updateOrder(roomId, editingId, { name, menuIndex, addonIndices })
      toast(`${name} 수정됨`)
    } else {
      store.addOrder(roomId, { name, menuIndex, addonIndices, createdAt: Date.now() })
      toast(`${name} 추가됨`)
    }
    setShowModal(false)
    setEditingId(null)
  }

  const handleRemove = (orderId: string) => {
    store.removeOrder(roomId, orderId)
  }

  const handleEdit = (orderId: string) => {
    setEditingId(orderId)
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setEditingId(null)
  }

  const editingOrder = editingId ? orders.find((o) => o.id === editingId) : undefined

  const handleShare = async () => {
    const url = window.location.origin + window.location.pathname + '#' + roomId
    if (navigator.share) {
      try {
        await navigator.share({ title: '크리스피 프레시 주문방', url })
        return
      } catch {}
    }
    await navigator.clipboard.writeText(url)
    toast('링크 복사됨')
  }

  const handleCopySummary = async () => {
    const label = isTakeout ? '포장주문' : '매장주문'
    const lines = details.map(
      (d, i) =>
        `${i + 1}. ${d.name} - ${d.menuName}${d.addonNames.length ? ' + ' + d.addonNames.join(', ') : ''} (${formatPrice(d.price)} / ${d.calories}kcal / P ${d.protein}g)`
    )
    const text = `[크리스피프레시 ${label}]\n${lines.join('\n')}\n\n총 ${orders.length}건 | 합계: ${formatPrice(totalPrice)} | 단백질 ${totalProtein}g`
    await navigator.clipboard.writeText(text)
    toast('요약 복사됨')
  }

  return (
    <div className="max-w-lg mx-auto min-h-dvh flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-xl border-b border-neutral-200 px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <button onClick={onLeave} className="text-sm text-neutral-500">
            ← 나가기
          </button>
          <span className="font-mono font-semibold tracking-widest text-sm text-neutral-900">
            {roomId}
          </span>
          <button onClick={handleShare} className="text-sm text-emerald-600 font-medium">
            공유
          </button>
        </div>

        {/* Takeout toggle */}
        <div className="bg-neutral-100 rounded-lg p-0.5 flex">
          <button
            onClick={() => handleToggle(true)}
            className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
              isTakeout ? 'bg-white text-emerald-700 shadow-sm' : 'text-neutral-500'
            }`}
          >
            포장 · 20% 할인
          </button>
          <button
            onClick={() => handleToggle(false)}
            className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
              !isTakeout ? 'bg-white text-emerald-700 shadow-sm' : 'text-neutral-500'
            }`}
          >
            매장 식사
          </button>
        </div>
      </header>

      {/* Orders list */}
      <div className="flex-1 px-4 pt-4 pb-36">
        {orders.length === 0 ? (
          <div className="text-center text-sm text-neutral-400 mt-20">
            아직 주문이 없습니다
          </div>
        ) : (
          <div className="space-y-2">
            {orders.map((order, idx) => {
              const d = details[idx]
              return (
                <div
                  key={order.id}
                  onClick={() => handleEdit(order.id)}
                  className="bg-white rounded-lg p-4 shadow-sm animate-slide-in cursor-pointer hover:bg-neutral-50 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-semibold text-neutral-900">{d.name}</span>
                      <div className="text-sm text-neutral-600 mt-0.5">{d.menuName}</div>
                      {d.addonNames.length > 0 && (
                        <div className="text-xs text-neutral-400 mt-0.5">
                          + {d.addonNames.join(', ')}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleRemove(order.id)
                      }}
                      className="text-neutral-300 hover:text-red-500 transition-colors ml-2 p-1"
                    >
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                        <line x1="4" y1="4" x2="12" y2="12" />
                        <line x1="12" y1="4" x2="4" y2="12" />
                      </svg>
                    </button>
                  </div>
                  <div className="border-t border-neutral-100 mt-3 pt-2 flex items-center justify-between">
                    <span className="text-xs text-neutral-400 tabular-nums">
                      {d.calories}kcal · P {d.protein}g
                    </span>
                    <span className="text-sm font-medium text-emerald-700 tabular-nums">
                      {formatPrice(d.price)}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-20 bg-white/95 backdrop-blur-xl border-t border-neutral-200">
        <div className="max-w-lg mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-neutral-500">
              {orders.length}건 · 단백질 {totalProtein}g
            </span>
            <span className="text-sm font-semibold text-neutral-900 tabular-nums">
              합계 {formatPrice(totalPrice)}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleCopySummary}
              disabled={orders.length === 0}
              className="flex-1 py-3 bg-neutral-100 text-neutral-700 text-sm font-medium rounded-lg hover:bg-neutral-200 transition-colors disabled:text-neutral-300"
            >
              요약 복사
            </button>
            <button
              onClick={() => setShowModal(true)}
              className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-colors"
            >
              주문 추가
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <OrderModal
          isTakeout={isTakeout}
          initial={
            editingOrder
              ? {
                  name: editingOrder.name,
                  menuIndex: editingOrder.menuIndex,
                  addonIndices: editingOrder.addonIndices,
                }
              : undefined
          }
          onSubmit={handleSubmitOrder}
          onClose={handleCloseModal}
        />
      )}
    </div>
  )
}
