import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);
    const [message, setMessage] = useState('');

    const increment = () => {
        setCount(prev => prev + 1);
        setMessage(`Has clickeado ${count + 1} veces`);
    };

    return (
        <div className="counter-app">
            <h2>Contador Interactivo</h2>
            <p className="numero">{count}</p>
            <button
                onClick={increment}
                className="btn-primary"
            >
                Increment
            </button>
            {message && <p className="mensaje">{message}</p>}
        </div>
    );
}

export default Counter;