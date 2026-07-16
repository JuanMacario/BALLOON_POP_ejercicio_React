import React from 'react';
import './Ventana-incio.css';
import { useContext } from 'react';
import { JuegoContext } from '../Context/JuegoContext';

export default function VentanaInicio() {
    const {
        iniciarJuego,
        ingresarNombre
    } = useContext(JuegoContext)

    return (
        <div className="modal-overlay">
            <div className="modal-ventana">

                {/* 1. Encabezado del Modal */}
                <div className="modal-cabecera">
                    <h2 className="modal-titulo">¡BIENVENIDO A!</h2>
                    <h1 className="modal-logo">BALLOON POP!</h1>
                </div>

                {/* 2. Formulario para el Nombre del Niño */}
                <div className="modal-seccion">
                    <label className="modal-label">¿Cómo te llamas?</label>
                    <input
                        type="text"
                        placeholder="Escribe tu nombre aquí..."
                        className="modal-input"
                        onChange={(event) =>ingresarNombre(event.target.value)}
                        required
                    />
                </div>

                {/* 3. Instrucciones de Juego */}
                <div className="modal-seccion instrucciones">
                    <h3>🎮 ¿Cómo jugar?</h3>
                    <p>¡Es súper fácil! Usa tu ratón o tu dedo para <strong>reventar los globos</strong> antes de que se acabe el tiempo. ¡Cada globo tiene puntos diferentes!</p>
                </div>

                {/* 4. Tabla de Valor de los Globos (Leyenda) */}
                <div className="modal-seccion">
                    <h4 className="leyenda-titulo">🎈 Puntos por Globo 🎈</h4>
                    <div className="leyenda-globos-grid">

                        {/* Globo de ejemplo 1 */}
                        <div className="leyenda-item">
                            <div className="globo-mini-contenedor">
                                {/* Aquí dentro irá el HTML/CSS de tu globo de color 1 */}
                                <span className="globo-placeholder rojo"></span>
                            </div>
                            <span className="globo-puntos">+1 pts</span>
                        </div>

                        {/* Globo de ejemplo 2 */}
                        <div className="leyenda-item">
                            <div className="globo-mini-contenedor">
                                <span className="globo-placeholder verde"></span>
                            </div>
                            <span className="globo-puntos">+2 pts</span>
                        </div>

                        {/* Globo de ejemplo 3 */}
                        <div className="leyenda-item">
                            <div className="globo-mini-contenedor">
                                <span className="globo-placeholder azul"></span>
                            </div>
                            <span className="globo-puntos">+5 pts!</span>
                        </div>

                        <div className="leyenda-item">
                            <div className="globo-mini-contenedor">
                                <span className="globo-placeholder negro"></span>
                            </div>
                            <span className="globo-puntos">-3 pts!</span>
                        </div>
                    </div>
                </div>

                {/* 5. Botón de Iniciar */}
                <button className="boton-iniciar" onClick={() => iniciarJuego()}>
                    ¡A JUGAR! 🚀
                </button>

            </div>
        </div>
    );
}