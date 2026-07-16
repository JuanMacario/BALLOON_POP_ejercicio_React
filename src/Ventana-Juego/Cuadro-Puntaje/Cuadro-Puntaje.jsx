import { useContext } from "react"
import { JuegoContext } from "../../Context/JuegoContext"

function CuadroPuntaje() {
    const { puntos } = useContext(JuegoContext)

    return (
        <div className="marcador-bloque puntaje">
            <span className="marcador-icono">⭐</span>
            <div className="marcador-texto">
                <span className="marcador-etiqueta">PUNTOS</span>
                <span className="marcador-valor">{puntos}</span>
            </div>
        </div>
    )
}

export { CuadroPuntaje }