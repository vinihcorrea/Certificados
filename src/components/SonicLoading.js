import React from 'react'
import sonic from '../assets/sonic.gif'

const SonicLoading = () => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      color: '#fff',
    }}
  >
    <img src={sonic} alt="Sonic carregando" style={{ height: 140, marginBottom: 16 }} />
    <p>Carregando certificados RSFN...</p>
  </div>
)

export default SonicLoading
