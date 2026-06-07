import { evaluate } from 'mathjs';

export function Calculator({ display, setDisplay }) {
    function handleclick(value,lastChar) {
        if (
         ["+", "-", "*", "/"].includes(lastChar) &&
         ["+", "-", "*", "/"].includes(value)
        )
        {
            setDisplay(prev => prev.slice(0, -1) + value);
         return; // ❌ stop it
        }
        setDisplay(prev => prev + value)
        if (value === "=") {
            const result = evaluate(display);
            setDisplay(result.toString());
            
            
        }
        if (value === " ") {
            setDisplay("")
        }

       

    }
    return (
        
        <>
            <div>
                <p>{ display }</p>
            </div>
            <div>

                <button onClick={() => { handleclick(0) }}>0</button>
                <button onClick={() => { handleclick(1) }}>1</button>
                <button onClick={() => { handleclick(2) }}>2</button>
                <button onClick={() => { handleclick(3) }}>3</button>
                <button onClick={() => { handleclick(4) }}>4</button>
                <button onClick={() => { handleclick(5) }}>5</button>
                <button onClick={() => { handleclick(6) }}>6</button>
                <button onClick={() => { handleclick(7) }}>7</button>
                <button onClick={() => { handleclick(8) }}>8</button>
                <button onClick={() => { handleclick(9) }}>9</button>
            </div>
            <div>
                <button onClick={() => { handleclick("=") }}>=</button>
                <button onClick={() => { handleclick("+") }}>+</button>
                <button onClick={() => { handleclick("*") }}>*</button>
                <button onClick={() => { handleclick("-") }}>-</button>
                <button onClick={() => { handleclick(" ") }}>clear</button>
            </div>
            
        </>
    )
}