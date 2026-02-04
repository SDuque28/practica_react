import React from 'react';
import './Inicio.css';

const Inicio: React.FC = () => {
  // Arreglo de preguntas y respuestas
  const preguntasYRespuestas = [
    {
      pregunta: "¿Qué es React?",
      respuesta: "React es una biblioteca de javascript creada por Facebook para construir interfaces de usuario son interactivas y eficientes permitiendo crear componentes reutilizables para aplicaciones web y móviles."
    },
    {
      pregunta: "¿Qué es la arquitectura de componentes?",
      respuesta: "La arquitectura de componentes o más conocida como cba es un enfoque de diseño de Software que construye aplicaciones ensamblando piezas modulares y reutilizables e independientes denominadas componentes."
    },
    {
      pregunta: "¿Qué es el proceso de transpilación?",
      respuesta: "La transpilación es el proceso de convertir código fuente escrito en un lenguaje de programación a otro lenguaje de programación que tiene un nivel de abstracción similar."
    },
    {
      pregunta: "¿Qué es JSX?",
      respuesta: "JSX es una extensión de sintaxis para JavaScript que permite escribir código similar a HTML dentro de archivos JavaScript, facilitando la creación de interfaces de usuario en React."
    },
    {
      pregunta: "¿Qué son los hooks?",
      respuesta: "Los hooks son funciones especiales en React que permiten usar el estado y otras características de React en componentes funcionales."
    },
    {
      pregunta: "¿Qué es VITE?",
      respuesta: "VITE es una herramienta de construcción y desarrollo rápido para aplicaciones web modernas que utiliza características nativas de los navegadores para ofrecer una experiencia de desarrollo más rápida y eficiente."
    },
    {
      pregunta: "¿Qué es el state?",
      respuesta: "El state es un objeto en React que almacena datos o información sobre el componente y puede cambiar con el tiempo, lo que provoca que el componente se vuelva a renderizar para reflejar esos cambios."
    },
    {
      pregunta: "¿Qué son los props?",
      respuesta: "Los props son propiedades que se pasan a los componentes de React para configurar su comportamiento o apariencia, permitiendo que los componentes sean reutilizables y personalizables."
    }
  ];

  return (
    <div className="app-container">
      <div className='app-containerHeader'>
        <h1 style={{ marginTop: 0 }}>Preguntas y Respuestas sobre React</h1>
      </div>
        <div className="questions-list">
          {preguntasYRespuestas.map((item, index) => (
            <div key={index} className="question-item">
              <h3>{item.pregunta}</h3>
              <p>{item.respuesta}</p>
            </div>
          ))}
        </div>
    </div>
  );
};

export default Inicio;
