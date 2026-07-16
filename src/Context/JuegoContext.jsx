import React, { useEffect } from "react";
import { use } from "react";
import { useState } from "react";
import { Children } from "react";

class Globo {
    constructor(id, estado, color) {
        this.id = id
        this.estado = estado
        this.color = color
        this.time = null
    }

    iniciarTiempo(reinciarGlobo) {
        this.time = setTimeout(() => {
            this.estado = "d-none"
            console.log('TiempoEjecutado')
            reinciarGlobo(this.id)
        }, 6000)
    }

    limpiarTiempo() {
        clearTimeout(this.time)
    }
}

const listaGlobos = []

for (let i = 1; i <= 12; i++) {
    const globo = new Globo(i, "d-none", "")
    listaGlobos.push(globo)
}

const JuegoContext = React.createContext()
const colores = ["rojo", "verde", "azul", "negro", "verde", "rojo"]
const IdCopia = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]
let Id = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"]
let cambiar = null
let contador = 0
let contadorReventados = 0
let puntosObtenidos = 0
let cantidadCorrectos = 0
let cantidadIncorrectos = 0

function JuegoProvider({ children }) {
    const [openModal, setOpenModal] = useState(true)
    const [openVentana, setOpenVentana] = useState(true)
    const [nameJuegador, setNameJuegador] = useState('')
    const [tiempo, setTiempo] = useState(0)
    const [arrayGlobos, setArrayGlobos] = useState(listaGlobos)
    const [cantidadReventado, setCantidadReventados] = useState(0)
    const [puntos, setPuntos] = useState(0)
    const [correctos, setCorrectos] = useState(0)
    const [incorrectos, setIncorrectos] = useState(0)

    function reinciarGlobo(index) {
        let copiaArray = [...arrayGlobos]
        let globoElegido = copiaArray.find(item => item.id == index)
        globoElegido.estado = 'd-none'
        Id.push(index)
        setArrayGlobos(copiaArray)
        escogerGlobo()
    }

    function ingresarNombre(value) {
        setNameJuegador(value)
    }

    function contadorJuego() {
        contador = 30
        setTiempo(contador)
        const temporizador = setInterval(() => {
            contador--
            setTiempo(contador)

            if (contador == -1) {
                clearInterval(temporizador)
                console.log("juegoTermiando")
                finalizarJuego()
            }
        }, 1000);
    }

    function finalizarJuego() {
        setOpenVentana(false)
        setOpenModal(true)
        setCorrectos(cantidadCorrectos)
        setIncorrectos(cantidadIncorrectos)

        arrayGlobos.forEach(element => {
            element.limpiarTiempo()
        });
    }

    function iniciarJuego() {
        if (nameJuegador.length > 0) {
            setOpenModal(false)
            contadorJuego()
            escogerGlobo()
            escogerGlobo()
            escogerGlobo()
            escogerGlobo()
        }
    }

    function escogerGlobo() {
        let indexElegidoGlobo = Math.floor(Math.random() * Id.length)
        let indexElegidoColor = Math.floor(Math.random() * colores.length)
        let idGloboElegido = Id[indexElegidoGlobo]
        let colorElegido = colores[indexElegidoColor]

        Id.splice(indexElegidoGlobo, 1)
        let copiaArray = [...arrayGlobos]
        let globoElegido = copiaArray.find(item => item.id == idGloboElegido)
        globoElegido.estado = ''
        globoElegido.color = colorElegido
        globoElegido.iniciarTiempo(reinciarGlobo)
    }

    function sumarPuntos(color) {
        if (color == "rojo") {
            puntosObtenidos = puntosObtenidos + 1
            cantidadCorrectos++
        } else if (color == 'verde') {
            puntosObtenidos = puntosObtenidos + 2
            cantidadCorrectos++
        } else if (color == 'azul') {
            puntosObtenidos = puntosObtenidos + 5
            cantidadCorrectos++
        } else {
            puntosObtenidos = puntosObtenidos - 3
            cantidadIncorrectos++
        }
        setPuntos(puntosObtenidos)
    }

    function logicaGlobo(id, color) {
        contadorReventados++
        setCantidadReventados(contadorReventados)
        sumarPuntos(color)
        let copiaArray = [...arrayGlobos]
        let globoElegido = copiaArray.find(item => item.id == id)
        Id.push(id)
        globoElegido.estado = 'd-none'
        setArrayGlobos(copiaArray)
        globoElegido.limpiarTiempo()
        escogerGlobo()
    }

    function reiniciarJuego() {
        listaGlobos.forEach(item => {
            item.estado = 'd-none'
            item.time = null
        })
        setArrayGlobos(listaGlobos)
        Id = IdCopia
        contadorReventados = 0
        puntosObtenidos = 0
        setPuntos(puntosObtenidos)
        cantidadCorrectos = 0
        cantidadIncorrectos = 0
        setCorrectos(0)
        setIncorrectos(0)
        setCantidadReventados(0)
        setOpenVentana(true)
        setNameJuegador("")
    }

    return (
        <JuegoContext.Provider value={{
            openModal,
            setOpenModal,
            openVentana,
            setOpenVentana,
            iniciarJuego,
            ingresarNombre,
            tiempo,
            arrayGlobos,
            logicaGlobo,
            cantidadReventado,
            nameJuegador,
            reiniciarJuego,
            puntos,
            correctos,
            incorrectos,
            sumarPuntos
        }}>
            {children}
        </JuegoContext.Provider>
    )
}



export { JuegoProvider, JuegoContext }