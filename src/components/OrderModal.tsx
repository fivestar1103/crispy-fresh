import { useState, useEffect } from 'react'
import { MENU, ADDONS, NAME_PRESETS } from '../data/menu'
import { formatPrice } from '../utils/format'

interface Props {
  isTakeout: boolean
  initial?: { name: string; menuIndex: number; addonIndices: number[] }
  onSubmit: (name: string, menuIndex: number, addonIndices: number[]) => void
  onClose: () => void
}

const LAST_NAME_KEY = 'crispy_last_name'

export default function OrderModal({ isTakeout, initial, onSubmit, onClose }: Props) {
  const isEdit = initial !== undefined
  const [name, setName] = useState(() => initial?.name ?? localStorage.getItem(LAST_NAME_KEY) ?? '')
  const [menuIndex, setMenuIndex] = useState<number | null>(initial?.menuIndex ?? null)
  const [addonIndices, setAddonIndices] = useState<number[]>(initial?.addonIndices ?? [])
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const toggleAddon = (i: number) => {
    setAddonIndices((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]))
  }

  const toggleMenu = (i: number) => {
    setMenuIndex((prev) => (prev === i ? null : i))
  }

  const totalPrice =
    menuIndex !== null
      ? (isTakeout ? MENU[menuIndex].price * 0.8 : MENU[menuIndex].price) +
        addonIndices.reduce((s, i) => s + ADDONS[i].price, 0)
      : addonIndices.reduce((s, i) => s + ADDONS[i].price, 0)

  const totalCal =
    (menuIndex !== null ? MENU[menuIndex].calories : 0) +
    addonIndices.reduce((s, i) => s + ADDONS[i].calories, 0)

  const totalProtein = menuIndex !== null ? MENU[menuIndex].protein ?? 0 : 0

  const canSubmit = name.trim() !== '' && menuIndex !== null

  const handleSubmit = () => {
    if (!canSubmit || menuIndex === null) return
    localStorage.setItem(LAST_NAME_KEY, name.trim())
    onSubmit(name.trim(), menuIndex, addonIndices)
  }

  const hoverImage = hoverIndex !== null ? MENU[hoverIndex].image : ''
  const previewSize = 192
  const previewLeft = Math.min(mousePos.x + 16, window.innerWidth - previewSize - 8)
  const previewTop = Math.min(mousePos.y + 16, window.innerHeight - previewSize - 8)

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      {hoverImage && (
        <img
          src={hoverImage}
          alt=""
          className="hidden sm:block fixed z-50 pointer-events-none rounded-lg shadow-2xl ring-1 ring-black/10 bg-white object-cover"
          style={{ left: previewLeft, top: previewTop, width: previewSize, height: previewSize }}
        />
      )}
      <div className="relative w-full sm:max-w-lg bg-white sm:rounded-xl max-h-dvh sm:max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-100 shrink-0">
          <button onClick={onClose} className="text-sm text-neutral-500">
            취소
          </button>
          <span className="text-sm font-semibold text-neutral-900">{isEdit ? '주문 수정' : '주문 추가'}</span>
          <div className="w-8" />
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 pb-4">
          {/* Name */}
          <div className="mt-4 mb-5">
            <label className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">
              이름
            </label>
            <div className="flex gap-1.5 mt-2 mb-2">
              {NAME_PRESETS.map((n) => (
                <button
                  key={n}
                  onClick={() => setName(n)}
                  className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                    name === n
                      ? 'bg-emerald-600 text-white'
                      : 'bg-neutral-100 text-neutral-500'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="직접 입력"
              className="w-full px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 placeholder:text-neutral-300"
            />
          </div>

          {/* Menu */}
          <div className="mb-5">
            <label className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">
              메뉴
            </label>
            <div className="mt-2 border border-neutral-200 rounded-lg divide-y divide-neutral-100 overflow-hidden">
              {MENU.map((item, i) => {
                const selected = menuIndex === i
                const price = isTakeout ? item.price * 0.8 : item.price
                return (
                  <button
                    key={i}
                    onClick={() => toggleMenu(i)}
                    onMouseEnter={() => setHoverIndex(i)}
                    onMouseLeave={() => setHoverIndex(null)}
                    onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
                    className={`w-full flex items-center justify-between px-3 py-2.5 text-left transition-colors ${
                      selected ? 'bg-emerald-50' : ''
                    }`}
                  >
                    <div className="flex-1 min-w-0">
                      <span
                        className={`text-sm ${
                          selected ? 'text-emerald-800 font-medium' : 'text-neutral-600'
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 ml-3 shrink-0">
                      <span
                        className={`text-xs tabular-nums ${
                          selected ? 'text-emerald-700' : 'text-neutral-400'
                        }`}
                      >
                        {item.calories}kcal
                      </span>
                      {item.protein !== undefined && (
                        <span
                          className={`text-xs tabular-nums ${
                            selected ? 'text-emerald-700' : 'text-neutral-400'
                          }`}
                        >
                          P {item.protein}g
                        </span>
                      )}
                      <span
                        className={`text-sm font-medium tabular-nums ${
                          selected ? 'text-emerald-700' : 'text-neutral-400'
                        }`}
                      >
                        {formatPrice(price)}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Addons */}
          <div>
            <label className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">
              애드온
            </label>
            <div className="flex flex-wrap gap-2 mt-2">
              {ADDONS.map((item, i) => {
                const selected = addonIndices.includes(i)
                return (
                  <button
                    key={i}
                    onClick={() => toggleAddon(i)}
                    className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                      selected
                        ? 'bg-emerald-600 text-white'
                        : 'bg-neutral-100 text-neutral-500'
                    }`}
                  >
                    {item.name}
                    <span className="ml-1 opacity-70 tabular-nums">{formatPrice(item.price)}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 border-t border-neutral-100 px-4 py-3 bg-white">
          <div className="flex items-center justify-between mb-3 text-sm">
            <span className="text-neutral-500">합계</span>
            <span className="font-semibold tabular-nums text-emerald-700">
              {formatPrice(totalPrice)} / {totalCal}kcal / P {totalProtein}g
            </span>
          </div>
          <button
            onClick={handleSubmit}
            disabled={!canSubmit}
            className="w-full py-3 rounded-lg text-sm font-semibold transition-colors bg-emerald-600 hover:bg-emerald-700 text-white disabled:bg-neutral-100 disabled:text-neutral-300"
          >
            {isEdit ? '저장' : '주문 추가'}
          </button>
        </div>
      </div>
    </div>
  )
}
