# 🎮 [Explota los Globos (BALLOON POP!)]

> **Estudiante:** Juan Diego Macario Sirin

---

## 📝 Descripción del Juego
Pequeño proyecto de un juego para niños que consiste en explotar globos, los cuales son de diferentes colores y diferente punteo que se iran sumando o restando dependiendo de cuales son los que se revienta durante un tiempo de 30 segundos.

---

## 🚀 Instrucciones para Ejecutar el Proyecto

Para ver un demo del proyecto puedes entrar en este link y probarlo tu mismo.

https://juanmacario.github.io/BALLOON_POP_ejercicio_React/

## Conceptos de React utilizados 

Para este proyectos utilice los conceptos basicos de React los cuales son:

* Componentes funcionales
* Estados (useState)
* Props
* Renderizado condicionales
* Manejo de eventos
* Context API

## Explicacion breve de Context API

## 🧠 Uso de Context API

En este proyecto se utilize **Context API** para tener toda la lógica del juego en un solo archivo y evitar el *prop drilling* (la práctica de pasar props a través de múltiples componentes intermedios que no los necesitan), asi como tambien mantener más limpio los componentes.

### ¿Cómo se implementó?
1. **Creación del Contexto (`JuegoContext`):** Cree un contexto utilizando la libreria de React useContext para tener un contexto de toda la parte logica del porgrama y evitar el prop drilling.
2. **Proveedor de Estado (`JurgoProvider`):** Este componente envuelve a toda la aplicación en el archivo principal, dandoles las funciones de actualización (como `reiniciarJuego` o `sumarPuntaje`) a todos los niveles de la interfaz.
3. **Consumo del Estado (`useContext`):** Componentes individuales como el marcador, las tarjetas del tablero y el menú final consumen directamente la información que necesitan usando el hook `useContext(JuegoContext)`.

> **Ventaja principal:** Esto permitió que la interfaz visual sea modular y limpia, separando por completo la lógica del juego Y el renderizado de los componentes.

## Dificultad principal encontrada

La problemática más grandes que tuve desde el pricipio de la elaboracion del proyecto fue el como iba a idicar a cada globo su tiempo en pantalla y cuando desaparecer si este no se preciona, así mismo el de cancelar su tiempo en pantalla si este es precionado.

A diferencia del resto de los reglamentos y acciones que deberia de realizar el proyecto como decidir de forma aleatoria donde aparecer, suma de puntos dependiendo el color o el uso del context para mantener codigo limpio,el problema o la dificultad más dificil que me enfrente fue justamente el programar cada globo y su tiempo en pantalla, luego de pensar por mucho tiempo, encontre una solucion que a mi opinion es bastante buena.

## Explicacion de resolucion de la dificultad encontrada

Recordando los conceptos básicos de Programacion Orienta a Objetos (POO), decidi que cada globo se trataria como un objeto con su color, estado, identificador único y dos funciones adicionles para programar su tiempo en pantalla como la cancelacion de su tiempo en pantalla si este se precionado.

Con esto logre de forma sencilla que cada globo puediera tener un tiempo determinado en pantalla así como su desaparicion y cancelacion automática si explotan el globo.

## Ventana de Inicio de Partida
![Captura de pantalla del juego](./public/Captura%20desde%202026-07-16%2016-26-33.png)

## Ventana del tablero de juego (Ya en partida)
![Captura de pantalla del juego](./public/Captura%20desde%202026-07-16%2016-27-32.png)

## Ventana de finalizacion de partida
![Captura de pantalla del juego](./public/Captura%20desde%202026-07-16%2016-28-23.png)
<!-- # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project. -->
