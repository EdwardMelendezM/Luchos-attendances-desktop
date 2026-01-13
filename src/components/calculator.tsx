import { useState } from "react";

export default function Calculator() {
    const [current, setCurrent] = useState<string>("0");
    const [previous, setPrevious] = useState<string | null>(null);
    const [operator, setOperator] = useState<string | null>(null);
    const [overwrite, setOverwrite] = useState<boolean>(false);

    const inputDigit = (digit: string) => {
        if (overwrite || current === "0") {
            setCurrent(digit);
            setOverwrite(false);
            return;
        }
        setCurrent((c) => (c === "0" ? digit : c + digit));
    };

    const inputDot = () => {
        if (overwrite) {
            setCurrent("0.");
            setOverwrite(false);
            return;
        }
        if (current.includes(".")) return;
        setCurrent((c) => c + ".");
    };

    const clearAll = () => {
        setCurrent("0");
        setPrevious(null);
        setOperator(null);
        setOverwrite(false);
    };

    const deleteDigit = () => {
        if (overwrite) {
            setCurrent("0");
            setOverwrite(false);
            return;
        }
        setCurrent((c) => (c.length <= 1 ? "0" : c.slice(0, -1)));
    };

    const chooseOperator = (op: string) => {
        if (previous === null) {
            setPrevious(current);
            setOperator(op);
            setOverwrite(true);
            return;
        }
        if (overwrite) {
            setOperator(op);
            return;
        }
        const result = compute(previous, current, operator);
        setPrevious(result);
        setCurrent(result);
        setOperator(op);
        setOverwrite(true);
    };

    const evaluate = () => {
        if (operator === null || previous === null) return;
        const result = compute(previous, current, operator);
        setCurrent(result);
        setPrevious(null);
        setOperator(null);
        setOverwrite(true);
    };

    const compute = (a: string, b: string, op: string | null) => {
        const x = parseFloat(a);
        const y = parseFloat(b);
        if (Number.isNaN(x) || Number.isNaN(y) || op === null) return "0";
        let res = 0;
        switch (op) {
            case "+":
                res = x + y;
                break;
            case "-":
                res = x - y;
                break;
            case "×":
            case "*":
                res = x * y;
                break;
            case "÷":
            case "/":
                res = y === 0 ? NaN : x / y;
                break;
            default:
                res = y;
        }
        if (!Number.isFinite(res)) return "Error";
        // trim unnecessary trailing zeros
        return String(Number(res.toFixed(12)));
    };

    return (
        <div className="calculator" style={{ width: 300, margin: "0 auto" }}>
            <div
                className="display"
                style={{
                    height: 64,
                    background: "#222",
                    color: "#fff",
                    fontSize: 24,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    padding: "0 12px",
                    borderRadius: 6,
                    marginBottom: 8,
                    overflow: "hidden",
                    whiteSpace: "nowrap",
                }}
                aria-live="polite"
            >
                {current}
            </div>

            <div
                className="buttons"
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 8,
                }}
            >
                <button onClick={clearAll} style={btnStyle(1)}>AC</button>
                <button onClick={deleteDigit} style={btnStyle()}>DEL</button>
                <button onClick={() => chooseOperator("÷")} style={btnStyle()}>÷</button>
                <button onClick={() => chooseOperator("×")} style={btnStyle()}>×</button>

                <button onClick={() => inputDigit("7")} style={btnStyle()}>7</button>
                <button onClick={() => inputDigit("8")} style={btnStyle()}>8</button>
                <button onClick={() => inputDigit("9")} style={btnStyle()}>9</button>
                <button onClick={() => chooseOperator("-")} style={btnStyle()}>-</button>

                <button onClick={() => inputDigit("4")} style={btnStyle()}>4</button>
                <button onClick={() => inputDigit("5")} style={btnStyle()}>5</button>
                <button onClick={() => inputDigit("6")} style={btnStyle()}>6</button>
                <button onClick={() => chooseOperator("+")} style={btnStyle()}>+</button>

                <button onClick={() => inputDigit("1")} style={btnStyle()}>1</button>
                <button onClick={() => inputDigit("2")} style={btnStyle()}>2</button>
                <button onClick={() => inputDigit("3")} style={btnStyle()}>3</button>
                <button onClick={evaluate} style={btnStyle(2)}>={/* large */}</button>

                <button onClick={() => inputDigit("0")} style={{ ...btnStyle(), gridColumn: "span 2" }}>0</button>
                <button onClick={inputDot} style={btnStyle()}>.</button>
            </div>
        </div>
    );
}

function btnStyle(span = 1): React.CSSProperties {
    return {
        height: 48,
        fontSize: 18,
        borderRadius: 6,
        border: "1px solid #ccc",
        background: "#f5f5f5",
        cursor: "pointer",
        gridColumn: `span ${span}`,
    };
}
