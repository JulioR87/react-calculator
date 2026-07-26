import React, { useState } from 'react';
import './App.css';

function App() {
    //1. Lugares donde se guardaran los 2 inputs y el resultado
    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [result, setResult] = useState(null);

    //2. Funciones para las operaciones matematicas
    const handleSum = () => {
        setResult(Number(num1) + Number(num2));
    };

    function handleSubtract() {
        setResult(Number(num1) - Number(num2));
    };

    const handleMultiply = () => {
        setResult(Number(num1) * Number(num2));
    };

    const handleDivide = () => {
        if (Number(num2) === 0) {
            setResult('No se puede dividir entre 0');
        } else {
            setResult(Number(num1) / Number(num2));
        }
    };

    return (
        <div className="calculator-container">
            <h1>Calculadora en React</h1>

            {/* Inputs para ingresar los números */}
            <div className="inputs-container">
                <input
                    type="number"
                    placeholder="Número 1"
                    value={num1}
                    onChange={(e) => setNum1(e.target.value)}
                    className="input-number"
                />
                <input
                    type="number"
                    placeholder="Número 2"
                    value={num2}
                    onChange={(e) => setNum2(e.target.value)}
                    className="input-number"
                />
            </div>

            {/* Botones para las 4 operaciones principales */}
            <div className="buttons-container">
                <button onClick={handleSum} className="btn-operator">+</button>
                <button onClick={handleSubtract} className="btn-operator">-</button>
                <button onClick={handleMultiply} className="btn-operator">*</button>
                <button onClick={handleDivide} className="btn-operator">/</button>
            </div>

            {/* Mostrar el resultado abajo */}
            <div>
                <h3>Resultado: {result !== null ? result : 'Ingresa datos'}</h3>
            </div>
        </div>
    );
}

export default App;