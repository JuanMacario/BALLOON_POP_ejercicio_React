import './Ventana-Resultado.css'
import { JuegoContext } from '../Context/JuegoContext';
import { useContext } from 'react';
import { Mensaje } from './Mensaje';

function VentanaResultado() {
    const {
        cantidadReventado,
        nameJuegador,
        reiniciarJuego,
        correctos,
        incorrectos,
        puntos } = useContext(JuegoContext)
    return (
        <div className="modal-overlay">
            <div className="modal-ventana-resultados">

                {/* 1. Encabezado de Celebración */}
                <div className="resultados-cabecera">
                    <span className="icono-corona">👑</span>
                    <h1 className="resultados-titulo">¡FIN DEL JUEGO!</h1>
                    {/* Espacio para el Nombre del Jugador */}
                    <h2 className="resultados-subtitulo">¡Increíble trabajo, <span className="nombre-jugador">{nameJuegador}</span>!</h2>
                </div>

                {/* 2. Mensaje según el resultado */}
                <Mensaje />

                {/* 3. Panel de Estadísticas (Grid de tarjetas infantiles) */}
                <div className="resultados-grid">

                    {/* Tarjeta 1: Puntaje Final (Destacada) */}
                    <div className="tarjeta-stat destacado">
                        <span className="stat-icono">🏆</span>
                        <span className="stat-etiqueta">PUNTAJE FINAL</span>
                        <span className="stat-valor">{puntos}</span>
                    </div>

                    {/* Tarjeta 2: Globos Totales */}
                    <div className="tarjeta-stat">
                        <span className="stat-icono">🎈</span>
                        <span className="stat-etiqueta">TOTAL GLOBOS REVENTADOS</span>
                        <span className="stat-valor">{cantidadReventado}</span>
                    </div>

                    {/* Tarjeta 3: Globos Positivos */}
                    <div className="tarjeta-stat positivo">
                        <span className="stat-icono">✅</span>
                        <span className="stat-etiqueta">POSITIVOS</span>
                        <span className="stat-valor">{correctos}</span>
                    </div>

                    {/* Tarjeta 4: Globos Negros */}
                    <div className="tarjeta-stat negativo">
                        <span className="stat-icono">💣</span>
                        <span className="stat-etiqueta">NEGROS</span>
                        <span className="stat-valor">{incorrectos}</span>
                    </div>

                </div>

                {/* 4. Botón Volver a Jugar */}
                <button className="boton-reiniciar" onClick={reiniciarJuego}>
                    ¡OTRA VEZ! 🔄
                </button>

            </div>
        </div>
    );
}

export { VentanaResultado }