import { useDispatch } from 'react-redux'
import { startGame } from '@/features/game/gameSlice'
import { profile } from '@/data/profile'
import PixelButton from '@/components/ui/PixelButton'

export default function TitleScreen() {
  const dispatch = useDispatch()

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 text-center">
      <p className="font-pixel text-xs text-cyan sm:text-sm">PLAYER 1</p>
      <h1 className="font-pixel text-3xl leading-tight text-gold [text-shadow:4px_4px_0_#b13w53] sm:text-5xl">
        {profile.name}
      </h1>
      <p className="text-3xl text-lime">{profile.title}</p>
      <PixelButton
        size="lg"
        autoFocus
        onClick={() => dispatch(startGame())}
        className="mt-6 animate-blink motion-reduce:animate-none"
      >
        PRESS START
      </PixelButton>
      <p className="text-xl text-muted">1 player / no continues needed</p>
    </main>
  )
}
