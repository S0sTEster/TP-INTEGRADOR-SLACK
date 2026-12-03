import { Link } from 'react-router'
import WorkspaceList from '../../Components/WorkspaceList/WorkspaceList'
import './HomeScreen.css'

function HomeScreen() {
  return (
    <div className='home-screen'>
      <div className='home-panel'>
        <header className='home-panel__header'>
          <span className='home-panel__tab'>Espacios de trabajo</span>
        </header>

        <div className='home-panel__body'>
          <p className='home-panel__section-title'>Listo para comenzar</p>
          <WorkspaceList />
        </div>

        <footer className='home-panel__footer'>
          <Link to='/workspaces/new' className='home-panel__link'>
            Crea un nuevo espacio de trabajo
          </Link>
          <p className='home-panel__footer-hint'>
            ¿No puedes ver tu espacio de trabajo?{' '}
            <button className='home-panel__link'>Prueba con otro correo electrónico</button>
          </p>
        </footer>
      </div>
    </div>
  )
}

export default HomeScreen
