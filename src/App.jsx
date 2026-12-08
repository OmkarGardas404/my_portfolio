import PixelPanel from './components/ui/PixelPanel'
import SectionTitle from './components/ui/SectionTitle';
import { useSelector } from 'react-redux';
import TitleScreen from '@/components/sections/TitleScreen';
import Hud from '@/components/sections/Hud';
export default function App() {
  const started = useSelector((state) => state.game.started);
  if(!started) return <TitleScreen />
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-12 p-6">
      <SectionTitle>UI PRIMITIVES TEST</SectionTitle>

      <PixelPanel title="NEXT UP">
        Character sheet and skills arrive in phase 4.
      </PixelPanel>
    </main>
  )
}