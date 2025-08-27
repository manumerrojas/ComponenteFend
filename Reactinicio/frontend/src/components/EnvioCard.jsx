import React from 'react'

const EnvioCard = ({ envio }) => {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #ffffff, #f8f9fa)',
      borderRadius: '15px',
      padding: '20px',
      boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
      border: '1px solid #e0e0e0',
      transition: 'all 0.3s ease',
      cursor: 'pointer'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '15px'
      }}>
        <span style={{
          background: '#3498db',
          color: 'white',
          padding: '5px 10px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: '600'
        }}>
          ID: #{envio.id}
        </span>
        <span style={{
          background: envio.estado === 'Disponible' ? '#27ae60' : '#e67e22',
          color: 'white',
          padding: '5px 10px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: '600'
        }}>
          {envio.estado}
        </span>
      </div>
      
      <h3 style={{ 
        color: '#2c3e50', 
        margin: '0 0 10px 0',
        fontSize: '18px'
      }}>
        🚚 {envio.origen} → {envio.destino}
      </h3>
      
      <div style={{ marginBottom: '15px' }}>
        <p style={{ margin: '5px 0', color: '#7f8c8d' }}>
          🏢 Transportista: <strong>{envio.transportista}</strong>
        </p>
        <p style={{ margin: '5px 0', color: '#7f8c8d' }}>
          📦 Tipo de carga: <strong>{envio.tipoCarga}</strong>
        </p>
        <p style={{ margin: '5px 0', color: '#7f8c8d' }}>
          ⚖️ Peso: <strong>{envio.peso}</strong>
        </p>
        <p style={{ margin: '5px 0', color: '#7f8c8d' }}>
          📐 Dimensiones: <strong>{envio.dimensiones}</strong>
        </p>
        <p style={{ margin: '5px 0', color: '#7f8c8d' }}>
          📅 Fecha: <strong>{envio.fecha}</strong>
        </p>
      </div>
      
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        paddingTop: '15px',
        borderTop: '1px solid #ecf0f1'
      }}>
        <span style={{
          fontSize: '20px',
          fontWeight: 'bold',
          color: '#e74c3c'
        }}>
          {envio.precio}
        </span>
        
        <button style={{
          background: 'linear-gradient(45deg, #e74c3c, #c0392b)',
          color: 'white',
          border: 'none',
          padding: '8px 15px',
          borderRadius: '8px',
          cursor: 'pointer',
          fontWeight: '600',
          transition: 'all 0.3s ease'
        }}>
          Contratar
        </button>
      </div>
    </div>
  )
}

export default EnvioCard