export default function Inicio() {
    let nombre = "Juan";
    let mostrarSaludo = true;
    return (
        <div>
            {(mostrarSaludo) ? <h1>Hola</h1> : ""}
            <p>{nombre}</p>
        </div>
    );
}