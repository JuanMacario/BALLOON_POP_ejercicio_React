import { useContext, useState } from 'react'
import React from 'react'
import './App.css'
import { TableroJuego } from './Ventana-Juego/Tablero-Juego/Tablero-Juego'
import { CuadroPuntaje } from './Ventana-Juego/Cuadro-Puntaje/Cuadro-Puntaje'
import { CuadroTemporizador } from './Ventana-Juego/Cuadro-Temporizador/Cuadro-Temporizador'
import { Modal } from './Modal/Index'
import { Ventana } from './Modal/Ventana'
import { JuegoContext } from './Context/JuegoContext'

function App() {
  const { openModal, openVentana } = React.useContext(JuegoContext)

  return (
    <div className="fondo-juego-contenedor">
      <div className="nube nube-izquierda"></div>
      <div className="nube nube-derecha"></div>

      <h1 className="titulo-principal">
        <span className="letra-pop">B</span>
        <span className="letra-pop">A</span>
        <span className="letra-pop">L</span>
        <span className="letra-pop">O</span>
        <span className="letra-pop">N</span>
        <span className="espacio"> </span>
        <span className="letra-pop destacado">P</span>
        <span className="letra-pop destacado">O</span>
        <span className="letra-pop destacado">P</span>
        <span className="letra-pop destacado">!</span>
      </h1>

      <div className="seccion-central-juego">

        <CuadroPuntaje />

        <div id='Tablero' className="zona-juego">
          <TableroJuego />
        </div>

        <CuadroTemporizador />
      </div>

      {openModal && (
        < Modal >
          <Ventana value={openVentana} />
        </Modal>
      )}
    </div>
  );
}

export default App
