import { useEffect } from 'react'
import { installRemoteControl, trackNavigation, usePath } from './lib/nav'
import { TINTA, corNoEscuro, sobreACor } from './lib/cor'
import { DEFAULT_SETTINGS, useSettings } from './lib/storage'
import Editor from './screens/Editor'
import Home from './screens/Home'
import Install from './screens/Install'
import { PlaylistEditor, PlaylistList } from './screens/Playlists'
import Run from './screens/Run'
import Scoreboard from './screens/Scoreboard'
import Settings from './screens/Settings'
import Support from './screens/Support'
import Timers from './screens/Timers'

const pageTitle = document.title

function Router({ path }: { path: string }) {
  const [, a, b] = path.split('/')
  switch (a) {
    case 'timers':
      return <Timers />
    case 'edit':
      return <Editor key={b} id={b ?? 'new'} />
    case 'run':
      return <Run key={b} kind="timer" id={b ?? ''} />
    case 'run-playlist':
      return <Run key={b} kind="playlist" id={b ?? ''} />
    case 'tv':
      return <Run key="tv" kind="tv" id="" />
    case 'scoreboard':
      return <Scoreboard />
    case 'playlists':
      return <PlaylistList />
    case 'playlist-edit':
      return <PlaylistEditor key={b} id={b ?? 'new'} />
    case 'settings':
      return <Settings />
    case 'support':
      return <Support />
    case 'install':
      return <Install />
    default:
      return <Home />
  }
}

export default function App() {
  const path = usePath()
  const [s] = useSettings()

  useEffect(() => {
    trackNavigation()
    return installRemoteControl()
  }, [])

  useEffect(() => {
    const raiz = document.documentElement.style
    const texto = sobreACor(s.accent)
    raiz.setProperty('--accent', s.accent)
    raiz.setProperty('--on-accent', texto)
    raiz.setProperty('--accent-ink', corNoEscuro(s.accent))
    // Cor clara: o nó grande da abertura fica cheio. Cor escura: fica suave, para não brigar com o título.
    raiz.setProperty('--marca-op', texto === TINTA ? '1' : '0.22')
    document.title = s.academy === DEFAULT_SETTINGS.academy ? pageTitle : `${s.academy} | TimerBJJ`
  }, [s.accent, s.academy])

  // O texto da página (para quem chega pelo Google) só aparece na tela inicial
  useEffect(() => {
    const sobre = document.getElementById('sobre')
    if (sobre) sobre.hidden = path !== '/'
    if (path !== '/') window.scrollTo(0, 0)
  }, [path])

  const bg = s.bgUrl.trim() ? { backgroundImage: `linear-gradient(rgba(0,0,0,.72), rgba(0,0,0,.82)), url("${s.bgUrl.replace(/"/g, '')}")` } : undefined
  return (
    <div className={`app ${bg ? 'com-fundo' : ''}`} style={bg}>
      <Router path={path} />
    </div>
  )
}
