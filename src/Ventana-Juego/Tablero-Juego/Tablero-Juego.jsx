import React, { useContext } from 'react';
import './Tablero-Juego.css';
import { Globo } from '../Globo./Globo';
import { JuegoContext } from '../../Context/JuegoContext';

function TableroJuego() {
    const { arrayGlobos } = useContext(JuegoContext)

    return (
        <div className="juego-contenedor-externo">
            <div className="tablero-juego">
                {
                    arrayGlobos.map(item => (
                        <div key={item.id} className="casilla-temporal">
                            <Globo id={item.id} color={item.color} estado={item.estado} />
                        </div>
                    ))
                }
            </div>
        </div>
    );
}

export { TableroJuego }

// // Ejemplo de globo rojo
// <Globo style={{ '--color-globo': '#FF4757' }} />

// // Ejemplo de globo negro (obstáculo)
// <Globo style={{ '--color-globo': '#2F3542' }} />