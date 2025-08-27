import React, { useState } from 'react'
import Login from './pages/Login'
import Registro from './pages/Registro'
import Dashboard from './pages/Dashboard'
import Historial from './pages/Historial'

function App() {
  const [pagina, setPagina] = useState('login')
  const [usuario, setUsuario] = useState(null)

  const handleLogin = (userData) => {
    setUsuario(userData)
    setPagina('dashboard')
  }

  const handleRegistro = (userData) => {
    setUsuario(userData)
    setPagina('dashboard')
  }

  const handleLogout = () => {
    setUsuario(null)
    setPagina('login')
  }

  return (
    <div className="container">
      {pagina === 'login' && (
        <Login 
          onLogin={handleLogin} 
          onIrRegistro={() => setPagina('registro')} 
        />
      )}
      
      {pagina === 'registro' && (
        <Registro 
          onRegistro={handleRegistro} 
          onIrLogin={() => setPagina('login')} 
        />
      )}
      
      {pagina === 'dashboard' && usuario && (
        <Dashboard 
          usuario={usuario} 
          onLogout={handleLogout} 
          onIrHistorial={() => setPagina('historial')} 
        />
      )}
      
      {pagina === 'historial' && usuario && (
        <Historial 
          usuario={usuario} 
          onLogout={handleLogout} 
          onIrDashboard={() => setPagina('dashboard')} 
        />
      )}
    </div>
  )
}

export default App