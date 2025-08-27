import React, { useState } from 'react'

const Registro = ({ onRegistro, onIrLogin }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert('Las contraseñas no coinciden')
      return
    }
    
    onRegistro({
      nombre: formData.nombre,
      email: formData.email
    })
  }

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh' 
    }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h2 style={{ 
            color: '#2c3e50', 
            marginBottom: '10px',
            fontSize: '28px',
            fontWeight: '700'
          }}>
            Crear Cuenta
          </h2>
          <p style={{ color: '#7f8c8d' }}>
            Únete a nuestra comunidad
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre completo"
            value={formData.nombre}
            onChange={handleChange}
            required
            className="input-field"
          />
          
          <input
            type="email"
            name="email"
            placeholder="Correo electrónico"
            value={formData.email}
            onChange={handleChange}
            required
            className="input-field"
          />
          
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
            required
            className="input-field"
          />
          
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirmar contraseña"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            className="input-field"
          />
          
          <button type="submit" className="btn-secondary" style={{ width: '100%' }}>
            Crear Cuenta
          </button>
        </form>

        <div style={{ 
          textAlign: 'center', 
          marginTop: '20px', 
          paddingTop: '20px', 
          borderTop: '1px solid #ecf0f1' 
        }}>
          <p style={{ color: '#7f8c8d' }}>
            ¿Ya tienes cuenta?{' '}
            <span 
              onClick={onIrLogin}
              style={{ 
                color: '#3498db', 
                cursor: 'pointer', 
                fontWeight: '600',
                textDecoration: 'underline'
              }}
            >
              Inicia sesión
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Registro