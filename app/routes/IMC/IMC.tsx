import { useState, useEffect } from "react";
import "./IMC.css"; // We'll create this CSS file

export default function IMC() {
  const [height, setHeight] = useState<number>(170); // in cm
  const [weight, setWeight] = useState<number>(70); // in kg
  const [bmi, setBmi] = useState<number>(0);
  const [bmiCategory, setBmiCategory] = useState<string>("");
  const [unit] = ('metric');

  // BMI categories
  const bmiCategories = [
    { min: 0, max: 18.5, category: "Bajo peso", color: "#FF6B6B"},
    { min: 18.5, max: 25, category: "Peso normal", color: "#4CAF50"},
    { min: 25, max: 30, category: "Sobrepeso", color: "#FF9800"},
    { min: 30, max: 35, category: "Obesidad grado I", color: "#FF5722"},
    { min: 35, max: 40, category: "Obesidad grado II", color: "#F44336"},
    { min: 40, max: 100, category: "Obesidad grado III", color: "#D32F2F"}
  ];

  // Calculate BMI based on selected unit system
  const calculateBMI = () => {
    let calculatedBmi = 0;
    
    const heightInMeters = height / 100;
    calculatedBmi = weight / (heightInMeters * heightInMeters);
    
    setBmi(parseFloat(calculatedBmi.toFixed(1)));
    
    // Find BMI category
    const category = bmiCategories.find(cat => 
      calculatedBmi >= cat.min && calculatedBmi < cat.max
    );
    setBmiCategory(category?.category || "Fuera de rango");
  };

  // Calculate on component mount and when inputs change
  useEffect(() => {
    calculateBMI();
  }, [height, weight, unit]);

  // Get current BMI category info
  const getCurrentCategory = () => {
    return bmiCategories.find(cat => bmi >= cat.min && bmi < cat.max) || bmiCategories[0];
  };

  const getIdealWeightRange = () => {
    const heightInMeters = height / 100 ;
    const minWeight = 18.5 * (heightInMeters * heightInMeters);
    const maxWeight = 25 * (heightInMeters * heightInMeters);
    
    return `${minWeight.toFixed(1)} - ${maxWeight.toFixed(1)} kg`;
    
  };

  return (
    <div className="bmi-calculator-container">
      <div className="bmi-header">
        <h1 style={{ marginTop: 0 }}>Calculadora de IMC</h1>
        <p className="bmi-subtitle">Índice de Masa Corporal</p>
      </div>

      <div className="bmi-content">
        {/* Left side: Input form */}
        <div className="bmi-input-section" style={{paddingBottom: '0px'}}>
            <div className="input-group">
              <div className="input-field">
                <label htmlFor="height">
                  <span className="input-label">Altura (cm)</span>
                  <span className="input-value">{height} cm</span>
                </label>
                <input
                  id="height"
                  type="range"
                  min="100"
                  max="250"
                  value={height}
                  onChange={(e) => setHeight(parseInt(e.target.value))}
                  className="slider"
                />
                <div className="slider-ticks">
                  <span>100</span>
                  <span>150</span>
                  <span>200</span>
                  <span>250</span>
                </div>
              </div>

              <div className="input-field">
                <label htmlFor="weight">
                  <span className="input-label">Peso (kg)</span>
                  <span className="input-value">{weight} kg</span>
                </label>
                <input
                  id="weight"
                  type="range"
                  min="30"
                  max="200"
                  value={weight}
                  onChange={(e) => setWeight(parseInt(e.target.value))}
                  className="slider"
                />
                <div className="slider-ticks">
                  <span>30</span>
                  <span>80</span>
                  <span>130</span>
                  <span>200</span>
                </div>
              </div>
            </div>
          <div className="numeric-inputs">
            <div className="numeric-input-group">
              <label>Altura exacta:</label>
                <div className="numeric-input">
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(parseInt(e.target.value) || 170)}
                    min="100"
                    max="250"
                  />
                  <span className="unit-suffix">cm</span>
                </div>
            </div>

            <div className="numeric-input-group">
              <label>Peso exacto:</label>
              <div className="numeric-input">
                <input
                  type="number"
                  value={weight} 
                  min={30}
                  max={200}
                />
                <span className="unit-suffix">kg</span>
              </div>
            </div>
          </div>
        </div>
        <div className="bmi-results-section">
          <div className="bmi-score-card">
            <div className="bmi-score-header">
              <h3 style={{
    marginTop: 0,
    marginBottom: '0.5rem'
}}>Tu IMC</h3>
              <div className="bmi-value" style={{ color: getCurrentCategory().color }}>
                {bmi}
              </div>
            </div>
            <div className="bmi-category" style={{ 
              backgroundColor: `${getCurrentCategory().color}20`,
              borderColor: getCurrentCategory().color
            }}>
              <span className="category-text">{bmiCategory}</span>
            </div>
          </div>
          <div className="ideal-weight">
            <h4 style={{marginTop: '0px',marginBottom: '0.5rem' }}>Peso ideal recomendado</h4>
            <p className="ideal-weight-range">{getIdealWeightRange()}</p>
          </div>
        </div>
        <div className="health-tips">
            <h4 style={{ marginTop: '0px' }}> Recomendaciones</h4>
            <ul>
              {bmi < 18.5 && (
                <>
                  <li> Aumenta la ingesta calórica con alimentos nutritivos</li>
                  <li> Realiza entrenamiento de fuerza para ganar músculo</li>
                  <li> Consume proteínas en cada comida</li>
                </>
              )}
              {bmi >= 18.5 && bmi < 25 && (
                <>
                  <li> ¡Excelente! Mantén tu peso actual</li>
                  <li> Continúa con una dieta balanceada</li>
                  <li> Realiza al menos 150 minutos de actividad semanal</li>
                </>
              )}
              {bmi >= 25 && (
                <>
                  <li> Reduce el consumo de alimentos procesados</li>
                  <li> Aumenta la actividad física regular</li>
                  <li> Bebe al menos 2 litros de agua diarios</li>
                  <li> Duerme 7-8 horas cada noche</li>
                </>
              )}
            </ul>
          </div>
      </div>
    </div>
  );
}