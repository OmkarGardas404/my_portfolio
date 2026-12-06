import { useDispatch, useSelector } from 'react-redux';
import { profile } from "@/data/profile";
import { skills } from "@/data/skills";
import './App.css'

const App = () => {
  const dispatch = useDispatch();
  const coins = useSelector(state => state.game.coins);
  return (
    <>
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-8 p-6 text-center">
      <h1 className="font-pixel text-4xl text-gold [text-shadow:4px_4px_0_#b13e53]">
        { profile.name }
      </h1>
      <p className="text-3xl text-lime">{ profile.title }</p>
      <div>
        <p>COINS: { coins }</p>
        <p>{skills.length} skills loaded from data</p>
        <div>
          <button>Hit Block</button>
          <button>Reset</button>
        </div>
      </div>
    </main>
    </>
  )
}

export default App
