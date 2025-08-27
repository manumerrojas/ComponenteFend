import React from 'react'

const Navbar = ({ usuario, onLogout }) => {
  return (
    <nav style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      padding: '15px 20px',
      background: 'linear-gradient(135deg, #2c3e50, #34495e)',
      color: 'white',
      borderRadius: '15px',
      marginBottom: '30px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.2)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{
          width: '40px',
          height: '40px',
          background: 'linear-gradient(45deg, #3498db, #2980b9)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          fontSize: '18px'
        }}>
          🚚
        </div>
        <div>
          <h3 style={{ margin: 0, fontSize: '18px' }}>CargoLink</h3>
          {usuario && (
            <p style={{ 
              margin: 0, 
              fontSize: '12px', 
              opacity: 0.8,
              marginTop: '2px'
            }}>
              Logística de {usuario.nombre}
            </p>
          )}
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        {usuario && (
          <button onClick={onLogout} className="btn-danger">
            Cerrar Sesión
          </button>
        )}
      </div>
    </nav>
  )
}

export default Navbar