import { useState, useEffect } from 'react'
import useData from './hooks/useData'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Login from './components/Login'
import Dashboard from './sections/Dashboard'
import Goals from './sections/Goals'
import Stakeholders from './sections/Stakeholders'
import Learning from './sections/Learning'
import Actions from './sections/Actions'
import Reflection from './sections/Reflection'

const SECTIONS = [
  { id: 'dashboard',    label: 'Dashboard' },
  { id: 'cile',         label: 'Cíle' },
  { id: 'stakeholders', label: 'Stakeholdeři' },
  { id: 'uceni',        label: 'Učení' },
  { id: 'akce',         label: 'Akce' },
  { id: 'reflexe',      label: 'Reflexe' },
]

function Toast({ show }) {
  return <div className={`toast${show ? ' show' : ''}`}>💾 Uloženo do Firebase</div>
}

export default function App() {
  const [active, setActive] = useState('dashboard')
  const [showToast, setShowToast] = useState(false)
  const { user, data, loading, update, saveStatus, signIn, signOut } = useData()

  useEffect(() => {
    if (saveStatus === 'saved') {
      setShowToast(true)
      const t = setTimeout(() => setShowToast(false), 2500)
      return () => clearTimeout(t)
    }
  }, [saveStatus])

  // Auth loading (Firebase resolving session)
  if (loading && user === undefined) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p>Připojuji se ke Google...</p>
      </div>
    )
  }

  // Not signed in → show login
  if (!user) {
    return <Login onSignIn={signIn} />
  }

  // Signed in but Firestore data loading
  if (loading || !data) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p>Načítám tvá data z Firebase...</p>
      </div>
    )
  }

  return (
    <>
      <Navbar
        sections={SECTIONS}
        active={active}
        onNav={setActive}
        startDate={data.profile.startDate}
        saveStatus={saveStatus}
        user={user}
        onSignOut={signOut}
      />

      <div className="container">
        <Hero profile={data.profile} update={update} />

        {active === 'dashboard'    && <Dashboard    data={data} update={update} />}
        {active === 'cile'         && <Goals        data={data} update={update} />}
        {active === 'stakeholders' && <Stakeholders data={data} update={update} />}
        {active === 'uceni'        && <Learning     data={data} update={update} />}
        {active === 'akce'         && <Actions      data={data} update={update} />}
        {active === 'reflexe'      && <Reflection   data={data} update={update} />}
      </div>

      <Toast show={showToast} />
    </>
  )
}
