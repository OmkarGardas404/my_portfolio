import { useDispatch, useSelector } from 'react-redux'
import { resetGame } from '@/features/game/gameSlice'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import PixelButton from '@/components/ui/PixelButton'

export default function Hud() {
  const dispatch = useDispatch()
  const coins = useSelector((state) => state.game.coins)
  const cleared = useSelector((state) => state.game.visited.length)

  return (
    <header className="sticky top-0 z-10 bg-ink/95 p-3 backdrop-blur-sm sm:p-4">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 border-4 border-white bg-ink-deep px-4 py-3">
        <span className="font-pixel text-xs text-gold">{profile.name}</span>

        <div className="flex gap-5 font-pixel text-[10px] sm:text-xs">
          <span>
            COINS <span className="text-gold">{coins}</span>
          </span>
          <span>
            LEVELS{' '}
            <span className="text-lime">
              {cleared}/{projects.length}
            </span>
          </span>
        </div>

        <PixelButton
          variant="crimson"
          size="sm"
          onClick={() => dispatch(resetGame())}
        >
          RESET
        </PixelButton>
      </div>
    </header>
  )
}