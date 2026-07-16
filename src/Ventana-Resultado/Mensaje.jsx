import { useContext } from "react"
import { JuegoContext } from "../Context/JuegoContext"

function Mensaje() {
    const { puntos } = useContext(JuegoContext)

    if (puntos > 25) {
        return (
            <div className="resultados-mensaje-caja">
                <p className="resultados-mensaje">
                    ¡Eres un maestro explotando globos! 🎉🎈
                </p>
            </div>
        )
    } else if (puntos > 10) {
        return (
            <div className="resultados-mensaje-caja">
                <p className="resultados-mensaje">
                    ¡Muy bien!
                </p>
            </div>
        )
    } else if (puntos > 0) {
        return (
            <div className="resultados-mensaje-caja">
                <p className="resultados-mensaje">
                    ¡Buen intento!
                </p>
            </div>
        )
    } else {
        return (
            <div className="resultados-mensaje-caja">
                <p className="resultados-mensaje">
                    ¡Cuidado con los globos negros!
                </p>
            </div>
        )
    }
}

export { Mensaje }