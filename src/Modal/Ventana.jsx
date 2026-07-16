import VentanaInicio from "../Ventana-Inicio/ventana-incio"
import { VentanaResultado } from "../Ventana-Resultado/Ventana-Resultado"
import { JuegoContext } from "../Context/JuegoContext"

function Ventana({ value }) {
    if (value) {
        return (
            <VentanaInicio />
        )
    } else {
        return (
            <VentanaResultado />
        )
    }
}

export { Ventana }
