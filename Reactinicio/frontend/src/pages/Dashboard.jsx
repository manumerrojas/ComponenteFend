import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import EnvioCard from '../components/EnvioCard'

function Dashboard({ usuario, onLogout, onIrHistorial }) {
  const enviosDisponibles = [
    {
      id: 1,
      transportista: "Logística Nacional S.A.",
      origen: "Bogotá",
      destino: "Medellín",
      fecha: "2025-08-27",
      tipoCarga: "Perecederos",
      peso: "1.200 kg",
      dimensiones: "2.4x1.8x1.5 m",
      precio: "$850.000",
      estado: "Disponible"
    },
    {
      id: 2,
      transportista: "CargoExpress",
      origen: "Cali",
      destino: "Barranquilla",
      fecha: "2025-08-28",
      tipoCarga: "Electrónicos",
      peso: "800 kg",
      dimensiones: "1.8x1.2x1.0 m",
      precio: "$720.000",
      estado: "Disponible"
    },
    {
      id: 3,
      transportista: "Transporte Seguro",
      origen: "Cartagena",
      destino: "Bucaramanga",
      fecha: "2025-08-29",
      tipoCarga: "Textiles",
      peso: "2.500 kg",
      dimensiones: "3.0x2.0x1.8 m",
      precio: "$1.200.000",
      estado: "Disponible"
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
            🚚 Panel de Control Logístico
          </h2>
          <p style={{ color: '#7f8c8d' }}>
            Bienvenido/a, {usuario.nombre}. Gestiona tus envíos de mercancías
          </p>
        </div>

        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px', flexWrap: 'wrap' }}>
          <button
            onClick={onIrHistorial}
            className="btn-primary"
            style={{ padding: '12px 25px' }}
          >
            📋 Historial de Envíos
          </button>

          <button
            className="btn-secondary"
            style={{ padding: '12px 25px' }}
          >
            ➕ Nuevo Envío
          </button>
        </div>

        <h3 style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '20px' }}>
          Envíos Disponibles
        </h3>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}>
          {enviosDisponibles.map((envio) => (
            <EnvioCard key={envio.id} envio={envio} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Dashboard