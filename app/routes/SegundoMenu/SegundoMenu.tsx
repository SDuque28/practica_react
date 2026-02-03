import { useState } from "react";
import Saludo from "../../components/Saludo/Saludo";
export default function SegundoMenu() {
    const [nombre, setNombre] = useState('');
    const [saludo, setSaludo] = useState('');
    const [esNombreValido, setEsNombreValido] = useState(false);
    const [enviado, setEnviado] = useState(false);
    function capturarNombre(e: React.FormEvent) {
        e.preventDefault();
        if (esNombreValido) {
            let saludoTemp = `Gracias por visitarnos, ${nombre}`;
            setSaludo(saludoTemp);
            setEnviado(true);
        } else {
            setEnviado(false);
        }
    }

    function manejadorNombre(e: React.ChangeEvent<HTMLInputElement>) {
        setNombre(e.target.value);
        setEsNombreValido(nombre.length > 3);
        setEnviado(false);
    }

    return (
        <div>
            <h1>Segundo Menu</h1>
            <form onSubmit={capturarNombre}>
                <label>Nombre: </label>
                <input
                    type="text"
                    placeholder="Nombre"
                    onChange={manejadorNombre}
                    style={{ border: !esNombreValido ? '2px solid red' : '1px solid #ccc' }}
                /><br />
                {!esNombreValido ? <span
                    style={{ color: 'red' }}>El nombre debe tener al menos 4 caracteres
                </span> : ''}
                <button type="submit">Enviar</button>
            </form>
            {enviado ? <Saludo mensaje={saludo} /> : ''}
        </div>
    );
}