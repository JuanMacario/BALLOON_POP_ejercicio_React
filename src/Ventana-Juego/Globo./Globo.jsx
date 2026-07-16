import React, { useContext } from 'react';
import './Globo.css';
import { JuegoContext } from '../../Context/JuegoContext';

function Globo({ id, color, estado }) {
    const { logicaGlobo, sumarPuntos } = useContext(JuegoContext)
    return (
        <div className={`globo-contenedor ${estado}`} onClick={() => {
            logicaGlobo(id, color)
        }}>
            {/* Cuerpo del globo */}
            <div className={`globo-cuerpo ${color}`}>
                {/* Brillo de luz en la parte superior */}
                <span className="globo-brillo"></span>
            </div>
            <span className="globo-nudo"></span>
            <span className="globo-hilo"></span>
        </div>
    );
}

export { Globo }