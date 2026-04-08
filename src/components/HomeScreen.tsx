import { useState } from 'react'
import { store } from '../store/FirebaseStore'

interface Props {
  onJoin: (roomId: string) => void
}

export default function HomeScreen({ onJoin }: Props) {
  const [code, setCode] = useState('')
  const [loading, setLoading] = useState(false)

  const handleCreate = async () => {
    setLoading(true)
    try {
      const roomId = await store.createRoom()
      onJoin(roomId)
    } finally {
      setLoading(false)
    }
  }

  const handleJoin = () => {
    const trimmed = code.trim().toUpperCase()
    if (trimmed.length >= 3) {
      onJoin(trimmed)
    }
  }

  return (
    <div className="min-h-dvh flex items-center justify-center px-4">
      <div className="w-full" style={{ maxWidth: 280 }}>
        <div className="text-center mb-10">
          <h1 className="text-lg font-semibold text-neutral-900 mb-1">크리스피 프레시</h1>
          <p className="text-sm text-neutral-400">단체 주문 취합</p>
        </div>

        <button
          onClick={handleCreate}
          disabled={loading}
          className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-lg transition-colors disabled:opacity-50"
        >
          {loading ? '생성 중…' : '새 주문방 만들기'}
        </button>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-neutral-200" />
          <span className="text-xs text-neutral-400">또는</span>
          <div className="flex-1 h-px bg-neutral-200" />
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value.toUpperCase())}
            onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
            placeholder="방 코드 입력"
            maxLength={5}
            className="flex-1 min-w-0 px-3 py-2.5 border border-neutral-200 rounded-lg text-sm font-mono font-semibold tracking-widest text-center placeholder:font-sans placeholder:tracking-normal placeholder:font-normal placeholder:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600"
          />
          <button
            onClick={handleJoin}
            disabled={code.trim().length < 3}
            className="px-5 py-2.5 bg-neutral-900 text-white text-sm font-medium rounded-lg transition-colors hover:bg-neutral-800 disabled:bg-neutral-100 disabled:text-neutral-300"
          >
            참여
          </button>
        </div>
      </div>
    </div>
  )
}
