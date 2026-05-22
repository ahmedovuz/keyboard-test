import { useEffect, useState } from "react";
import "./index.css";

export default function App() {
  const [pressed, setPressed] = useState([]);

  useEffect(() => {
    const down = (e) => {
      e.preventDefault();

      setPressed((prev) => {
        if (prev.includes(e.code)) {
          return prev.filter((k) => k !== e.code);
        }
        return [...prev, e.code];
      });
    };

    window.addEventListener("keydown", down);

    return () => window.removeEventListener("keydown", down);
  }, []);

  const Key = ({ code, label, className = "" }) => {
    const active = pressed.includes(code);

    return (
      <div className={`key ${active ? "active" : ""} ${className}`}>
        {label}
      </div>
    );
  };

  return (
    <div className="app">

      <h1>⌨ Apple Style 3D Keyboard</h1>

      <div className="keyboard">

        {/* F row */}
        <div className="row">
          <Key code="Escape" label="esc" />
          <Key code="F1" label="F1" />
          <Key code="F2" label="F2" />
          <Key code="F3" label="F3" />
          <Key code="F4" label="F4" />
          <Key code="F5" label="F5" />
          <Key code="F6" label="F6" />
          <Key code="F7" label="F7" />
          <Key code="F8" label="F8" />
          <Key code="F9" label="F9" />
          <Key code="F10" label="F10" />
          <Key code="F11" label="F11" />
          <Key code="F12" label="F12" />
        </div>

        {/* numbers */}
        <div className="row">
          <Key code="Backquote" label="`" />
          <Key code="Digit1" label="1" />
          <Key code="Digit2" label="2" />
          <Key code="Digit3" label="3" />
          <Key code="Digit4" label="4" />
          <Key code="Digit5" label="5" />
          <Key code="Digit6" label="6" />
          <Key code="Digit7" label="7" />
          <Key code="Digit8" label="8" />
          <Key code="Digit9" label="9" />
          <Key code="Digit0" label="0" />
          <Key code="Minus" label="-" />
          <Key code="Equal" label="=" />
          <Key code="Backspace" label="⌫" className="wide" />
        </div>

        {/* Q row */}
        <div className="row">
          <Key code="Tab" label="tab" className="wide" />
          <Key code="KeyQ" label="Q" />
          <Key code="KeyW" label="W" />
          <Key code="KeyE" label="E" />
          <Key code="KeyR" label="R" />
          <Key code="KeyT" label="T" />
          <Key code="KeyY" label="Y" />
          <Key code="KeyU" label="U" />
          <Key code="KeyI" label="I" />
          <Key code="KeyO" label="O" />
          <Key code="KeyP" label="P" />
        </div>

        {/* ASDF */}
        <div className="row">
          <Key code="CapsLock" label="caps" className="wide" />
          <Key code="KeyA" label="A" />
          <Key code="KeyS" label="S" />
          <Key code="KeyD" label="D" />
          <Key code="KeyF" label="F" />
          <Key code="KeyG" label="G" />
          <Key code="KeyH" label="H" />
          <Key code="KeyJ" label="J" />
          <Key code="KeyK" label="K" />
          <Key code="KeyL" label="L" />
          <Key code="Enter" label="enter" className="wide" />
        </div>

        {/* ZXCV */}
        <div className="row">
          <Key code="ShiftLeft" label="shift" className="wide" />
          <Key code="KeyZ" label="Z" />
          <Key code="KeyX" label="X" />
          <Key code="KeyC" label="C" />
          <Key code="KeyV" label="V" />
          <Key code="KeyB" label="B" />
          <Key code="KeyN" label="N" />
          <Key code="KeyM" label="M" />
          <Key code="ShiftRight" label="shift" className="wide" />
        </div>

        {/* ctrl alt win */}
        <div className="row">
          <Key code="ControlLeft" label="ctrl" />
          <Key code="MetaLeft" label="cmd" />
          <Key code="AltLeft" label="alt" />
          <Key code="Space" label="space" className="space" />
          <Key code="AltRight" label="alt" />
          <Key code="MetaRight" label="cmd" />
          <Key code="ControlRight" label="ctrl" />
        </div>

        {/* arrows */}
        <div className="row">
          <Key code="ArrowUp" label="↑" />
        </div>

        <div className="row">
          <Key code="ArrowLeft" label="←" />
          <Key code="ArrowDown" label="↓" />
          <Key code="ArrowRight" label="→" />
        </div>

        {/* numpad */}
        <div className="row">
          <Key code="Numpad1" label="1" />
          <Key code="Numpad2" label="2" />
          <Key code="Numpad3" label="3" />
          <Key code="Numpad4" label="4" />
          <Key code="Numpad5" label="5" />
          <Key code="Numpad6" label="6" />
          <Key code="Numpad7" label="7" />
          <Key code="Numpad8" label="8" />
          <Key code="Numpad9" label="9" />
          <Key code="Numpad0" label="0" />
        </div>

      </div>
    </div>
  );
}