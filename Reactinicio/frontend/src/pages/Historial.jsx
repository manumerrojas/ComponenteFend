import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Historial = ({ usuario, onLogout, onIrDashboard }) => {
  const historialEnvios = [
    { 
      id: 1, 
      transportista: "Logística Nacional S.A.", 
      origen: "Bogotá", 
      destino: "Medellín", 
      fecha: "2025-08-20",
      tipoCarga: "Alimentos",
      peso: "800 kg",
      estado: "Entregado",
      tracking: "DELIVERED",
      valoracion: "⭐️⭐️⭐️⭐️⭐️"
    },
    { 
      id: 2, 
      transportista: "CargoExpress", 
      origen: "Cali", 
      destino: "Barranquilla", 
      fecha: "2025-08-18",
      tipoCarga: "Materias primas",
      peso: "1.500 kg",
      estado: "Entregado",
      tracking: "DELIVERED",
      valoracion: "⭐️⭐️⭐️⭐️"
    },
    { 
      id: 3, 
      transportista: "Transporte Seguro", 
      origen: "Cartagena", 
      destino: "Bucaramanga", 
      fecha: "2025-08-15",
      tipoCarga: "Productos farmacéuticos",
      peso: "600 kg",
      estado: "Entregado",
      tracking: "DELIVERED",
      valoracion: "⭐️⭐️⭐️⭐️⭐️"
    }
  ]

  return (
    <div>
      <Navbar usuario={usuario} onLogout={onLogout} />
      
      <div style={{ padding: '20px 0' }}>
        <div style={{ 
          textAlign: 'center', 
          marginBottom: '30px',
          background: 'white',
          borderRadius: '15px',
          padding: '20px',
          boxShadow: '0 5px 20px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ 
            color: '#2c3e50', 
            marginBottom: '10px',
            fontSize: '24px'
          }}>
            📊 Historial de Envíos
          </h2>
          <p style={{ color: '#7f8c8d' }}>
            Revisa el estado de todos tus envíos de mercancías
          </p>
        </div>

        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px', flexWrap: 'wrap' }}>
          <button 
            onClick={onIrDashboard} 
            className="btn-primary"
            style={{ padding: '12px 25px' }}
          >
            ← Volver al Dashboard
          </button>
          
          <button 
            className="btn-secondary"
            style={{ padding: '12px 25px' }}
          >
            📊 Reportes y Estadísticas
          </button>
        </div>

        <div className="table-container">
          <table style={{ 
            width: '100%', 
            borderCollapse: 'collapse',
            textAlign: 'left'
          }}>
            <thead>
              <tr style={{ 
                backgroundColor: '#3498db', 
                color: 'white' 
              }}>
                <th style={{ padding: '15px', borderBottom: '2px solid #2980b9' }}>ID</th>
                <th style={{ padding: '15px', borderBottom: '2px solid #2980b9' }}>Transportista</th>
                <th style={{ padding: '15px', borderBottom: '2px solid #2980b9' }}>Origen → Destino</th>
                <th style={{ padding: '15px', borderBottom: '2px solid #2980b9' }}>Tipo Carga</th>
                <th style={{ padding: '15px', borderBottom: '2px solid #2980b9' }}>Peso</th>
                <th style={{ padding: '15px', borderBottom: '2px solid #2980b9' }}>Estado</th>
                <th style={{ padding: '15px', borderBottom: '2px solid #2980b9' }}>Valoración</th>
              </tr>
            </thead>
            <tbody>
              {historialEnvios.map((envio) => (
                <tr key={envio.id} style={{ 
                  borderBottom: '1px solid #ecf0f1',
                  transition: 'background-color 0.3s ease'
                }}>
                  <td style={{ padding: '15px', fontWeight: '600' }}>#{envio.id}</td>
                  <td style={{ padding: '15px' }}>{envio.transportista}</td>
                  <td style={{ padding: '15px' }}>
                    {envio.origen} → {envio.destino}
                  </td>
                  <td style={{ padding: '15px' }}>{envio.tipoCarga}</td>
                  <td style={{ padding: '15px', fontWeight: '600' }}>{envio.peso}</td>
                  <td style={{ padding: '15px' }}>
                    <span style={{ 
                      background: '#27ae60', 
                      color: 'white', 
                      padding: '5px 10px', 
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {envio.estado}
                    </span>
                  </td>
                  <td style={{ padding: '15px' }}>{envio.valoracion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}

export default Historial