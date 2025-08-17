import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [input, setInput] = useState('');

  const calculateResult = (input) => {
    let result;
    try {
      const operators = ['+', '-', '*', '/', '%'];
      let currentOperator = null;
      for (let i = 0; i < input.length; i++) {
        const char = input[i];
        if (operators.includes(char)) {
          if (currentOperator === null) {
            currentOperator = char;
          } else {
            const num1 = parseFloat(input.slice(0, i));
            const num2 = parseFloat(input.slice(i + 1));
            if (currentOperator === '+') {
              result = num1 + num2;
            } else if (currentOperator === '-') {
              result = num1 - num2;
            } else if (currentOperator === '*') {
              result = num1 * num2;
            } else if (currentOperator === '/') {
              result = num1 / num2;
            } else if (currentOperator === '%') {
              result = num1 % num2;
            }
            setInput(result.toString());
            currentOperator = null;
          }
        }
      }
      if (currentOperator !== null) {
        const num1 = parseFloat(input);
        const num2 = parseFloat(input.slice(input.indexOf(currentOperator) + 1));
        if (currentOperator === '+') {
          result = num1 + num2;
        } else if (currentOperator === '-') {
          result = num1 - num2;
        } else if (currentOperator === '*') {
          result = num1 * num2;
        } else if (currentOperator === '/') {
          result = num1 / num2;
        } else if (currentOperator === '%') {
          result = num1 % num2;
        }
        setInput(result.toString());
      }
    } catch (error) {
      setInput('Invalid Expression');
    }
  }
  const handleButtonClick = (value) => {
    if (value === 'AC') {
      setInput('');
    } else if (value === 'DEL') {
      setInput(input.slice(0, -1));
    } else if (value === '=') {
      // try {
      //   setInput(eval(input).toString());
      // } catch (error) {
      //   setInput('Error');
      // }
      calculateResult(input);
    } else {
      setInput(input + value);
    }
  }

  return (
    <div className='container'>
      <div className='calc'>
        <h1 id='input'>{input}</h1>
        <div>
          <div>
            <button onClick={() => handleButtonClick('AC')}>AC</button>
            <button onClick={() => handleButtonClick('DEL')}>DEL</button>
            <button onClick={() => handleButtonClick('%')}>%</button>
            <button onClick={() => handleButtonClick('/')}>/</button>
          </div>
          <div>
            <button onClick={() => handleButtonClick('7')}>7</button>
            <button onClick={() => handleButtonClick('8')}>8</button>
            <button onClick={() => handleButtonClick('9')}>9</button>
            <button onClick={() => handleButtonClick('*')}>x</button>
          </div>
          <div>
            <button onClick={() => handleButtonClick('4')}>4</button>
            <button onClick={() => handleButtonClick('5')}>5</button>
            <button onClick={() => handleButtonClick('6')}>6</button>
            <button onClick={() => handleButtonClick('-')}>-</button>
          </div>
          <div>
            <button onClick={() => handleButtonClick('1')}>1</button>
            <button onClick={() => handleButtonClick('2')}>2</button>
            <button onClick={() => handleButtonClick('3')}>3</button>
            <button onClick={() => handleButtonClick('+')}>+</button>
          </div>
          <div>
            <button onClick={() => handleButtonClick('0')}>0</button>
            <button onClick={() => handleButtonClick('00')}>00</button>
            <button onClick={() => handleButtonClick('.')}>.</button>
            <button onClick={() => handleButtonClick('=')}>=</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App