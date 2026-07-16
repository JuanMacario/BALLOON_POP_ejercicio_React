import { JuegoContext } from "../../Context/JuegoContext"
import { useContext } from "react"

function CuadroTemporizador() {
    const { tiempo} = useContext(JuegoContext)

    return (
        <div className="marcador-bloque tiempo">
            <span className="marcador-icono">⏳</span>
            <div className="marcador-texto">
                <span className="marcador-etiqueta">TIEMPO</span>
                <span className="marcador-valor">{tiempo}s</span>
            </div>
        </div>
    )
}

export { CuadroTemporizador }