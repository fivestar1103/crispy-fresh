import { useState, useEffect } from 'react'
import HomeScreen from './components/HomeScreen'
import RoomScreen from './components/RoomScreen'
import Toast from './components/Toast'

function getHashRoom(): string {
  return window.location.hash.replace('#', '').trim()
}

export default function App() {
  const [roomId, setRoomId] = useState(getHashRoom)

  useEffect(() => {
    const handler = () => setRoomId(getHashRoom())
    window.addEventListener('hashchange', handler)
    return () => window.removeEventListener('hashchange', handler)
  }, [])

  const joinRoom = (id: string) => {
    window.location.hash = id
    setRoomId(id)
  }

  const leaveRoom = () => {
    window.location.hash = ''
    setRoomId('')
  }

  return (
    <>
      {roomId ? (
        <RoomScreen roomId={roomId} onLeave={leaveRoom} />
      ) : (
        <HomeScreen onJoin={joinRoom} />
      )}
      <Toast />
    </>
  )
}
