import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import reactLogoAssets from './assets/reactLogo.png'
import webDev from './assets/webDev.png'
import './App.css'
import Button from './assets/components/Button'
import Image from './assets/components/Image'

const App = () => {
  // const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Button>Sono un bottone E sono un component, la mia vita è bellissima e completa</Button>
        <Image immagine={reactLogoAssets} alternativa='Logo react' heigth="200" width="200">
          
        </Image>
        <button>Sono un bottone ma NON sono un component. La mia vita è triste e sola, nessuno vuole usarmi come component, penso che andrò a casa...</button>
        <Image immagine={webDev} alternativa='webDev immagine' heigth="200" width="200"></Image>
        <button>Come il mio compagno sopra, sono un button e basta, vorrei tanto essere un component... aiutatemi ad esserlo, basta un click... per favore capo...</button>
        <Button>Non considerate questi bottoni non component, sporcano solo le nostre pagine, NOI siamo i bottoni superiori, siamo pure colorati dai, che altro devo dirti</Button>
      </div>
    </>
  )
}

export default App
