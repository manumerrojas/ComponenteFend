import React from 'react'

const Footer = () => {
  return (
    <footer style={{
      textAlign: 'center',
      padding: '20px',
      background: 'linear-gradient(135deg, #2c3e50, #34495e)',
      color: 'white',
      borderRadius: '15px',
      marginTop: '40px',
      boxShadow: '0 -5px 20px rgba(0,0,0,0.1)'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div style={{ textAlign: 'left' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>CargoLink</h4>
          <p style={{ margin: 0, fontSize: '12px', opacity: 0.8 }}>
            Tu partner en logística y transporte
          </p>
        </div>
        
        <div style={{ textAlign: 'center' }}>
          <p style={{ margin: 0, fontSize: '14px' }}>
            © 2025 CargoLink. Todos los derechos reservados.
          </p>
          <p style={{ margin: '5px 0 0 0', fontSize: '12px', opacity: 0.8 }}>
            Sistema de gestión logística
          </p>
        </div>
        
        <div style={{ textAlign: 'right' }}>
          <p style={{ margin: 0, fontSize: '12px', opacity: 0.8 }}>
            📧 operaciones@cargolink.com<br/>
            📞 +57 1 800-LOGISTICA
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer