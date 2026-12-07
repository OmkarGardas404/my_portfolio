import { useDispatch, useSelector } from 'react-redux'
import { profile } from '@/data/profile'
import { skills } from '@/data/skills'
import './App.css'
import { hitBlock, resetGame } from './features/game/gameSlice'

const App = () => {
  const dispatch = useDispatch()
  const coins = useSelector((state) => state.game.coins)
  return (
    <>
      <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-8 p-6 text-center">
        <h1 className="font-pixel text-4xl text-gold [text-shadow:4px_4px_0_#b13e53]">
          {profile.name}
        </h1>
        <p className="text-3xl text-lime">{profile.title}</p>
        <div className="w-full border-4 border-white bg-panel p-6 shadow-pixel">
          <p className="font-pixel text-sm text-gold">COINS: {coins}</p>
          <p className="mt-3">{skills.length} skills loaded from data</p>
          <div className="mt-5 flex justify-center gap-4">
            <button
              onClick={() => dispatch(hitBlock(coins))}
              className="cursor-pointer border-4 border-white bg-gold px-4 py-3 font-pixel text-xs text-ink shadow-pixel-sm"
            >
              Hit Block
            </button>
            <button onClick={() => dispatch(resetGame())}
            className="cursor-pointer border-4 border-white bg-gold px-4 py-3 font-pixel text-xs text-ink shadow-pixel-sm"
              >Reset</button>
          </div>
        </div>
        <p className="animate-blink font-pixel text-sm">PRESS START</p>
      </main>
    </>
  )
}

export default App
