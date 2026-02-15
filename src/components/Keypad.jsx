import React, { useState } from 'react';
import { STANDARD_KEYS, SCIENTIFIC_FUNCTIONS } from '../logic/scientific';

/**
 * Keypad component — renders calculator buttons in a grid
 */
export default function Keypad({ dispatch, mode }) {
    const [pressedKey, setPressedKey] = useState(null);

    const handleClick = (key) => {
        setPressedKey(key.label);
        setTimeout(() => setPressedKey(null), 150);

        switch (key.value) {
            case 'AC':
                dispatch({ type: 'CLEAR' });
                break;
            case 'DEL':
                dispatch({ type: 'DELETE' });
                break;
            case '=':
                dispatch({ type: 'EQUALS' });
                break;
            case 'NEGATE':
                dispatch({ type: 'NEGATE' });
                break;
            default:
                dispatch({ type: 'INPUT', value: key.value });
                break;
        }
    };

    return (
        <div className="keypad-container" id="keypad-container">
            {mode === 'scientific' && (
                <div className="keypad-scientific" id="keypad-scientific">
                    {SCIENTIFIC_FUNCTIONS.map((key) => (
                        <button
                            key={key.label}
                            id={`key-sci-${key.label}`}
                            className={`key key-scientific ${pressedKey === key.label ? 'key-pressed' : ''}`}
                            onClick={() => handleClick(key)}
                            aria-label={key.label}
                        >
                            {key.label}
                        </button>
                    ))}
                </div>
            )}
            <div className="keypad-standard" id="keypad-standard">
                {STANDARD_KEYS.map((key) => (
                    <button
                        key={key.label}
                        id={`key-${key.label}`}
                        className={`key ${key.className} ${pressedKey === key.label ? 'key-pressed' : ''}`}
                        onClick={() => handleClick(key)}
                        aria-label={key.label}
                    >
                        {key.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
