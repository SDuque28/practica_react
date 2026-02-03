import React from 'react';
import './Inicio.css';

const Inicio: React.FC = () => {
  // Arreglo de preguntas y respuestas
  const preguntasYRespuestas = [
    {
      pregunta: "¿Qué es React?",
      respuesta: "React es una biblioteca de JavaScript para construir interfaces de usuario."
    },
    {
      pregunta: "¿Qué es la arquitectura de componentes?",
      respuesta: "La arquitectura de componentes es un enfoque para construir aplicaciones dividiendo la interfaz en componentes reutilizables."
    },
    {
      pregunta: "¿Qué es el proceso de transpilación?",
      respuesta: "El proceso de transpilación convierte código de un lenguaje a otro, como de TypeScript a JavaScript."
    },
    {
      pregunta: "¿Qué es JSX?",
      respuesta: "JSX es una sintaxis que permite escribir HTML dentro de JavaScript en React."
    },
    {
      pregunta: "¿Qué son los hooks?",
      respuesta: "Los hooks son funciones que permiten usar estado y otras características de React en componentes funcionales."
    },
    {
      pregunta: "¿Qué es VITE?",
      respuesta: "VITE es una herramienta de construcción que mejora la experiencia de desarrollo con módulos ES nativos."
    },
    {
      pregunta: "¿Qué es el state?",
      respuesta: "El state es un objeto que almacena datos que pueden cambiar en un componente de React."
    },
    {
      pregunta: "¿Qué son los props?",
      respuesta: "Los props son propiedades que se pasan a los componentes de React para personalizar su comportamiento."
    }
  ];

  return (
    <div className="app-container">
      <div className="questions-section">
        <h2>Preguntas y Respuestas sobre React</h2>
        <div className="questions-list">
          {preguntasYRespuestas.map((item, index) => (
            <div key={index} className="question-item">
              <h3>{item.pregunta}</h3>
              <p>{item.respuesta}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Inicio;
