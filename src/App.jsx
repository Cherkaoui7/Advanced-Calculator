import React, { useReducer, useState, useCallback } from 'react';
import Display from './components/Display';
import Keypad from './components/Keypad';
import HistoryPanel from './components/HistoryPanel';
import ModeToggle from './components/ModeToggle';
import { calculate } from './logic/calculate';
import { canAppend } from './logic/validator';
import { useKeyboard } from './hooks/useKeyboard';
import './styles/calculator.css';

// ─── State Machine ───────────────────────────────────
const initialState = {
    expression: '',
    result: '',
    previousExpression: '',
    error: null,
    evaluated: false,
};

function reducer(state, action) {
    switch (action.type) {
        case 'INPUT': {
            const value = action.value;

            // If we just evaluated, start fresh (unless operator is pressed)
            if (state.evaluated) {
                const isOperator = ['+', '-', '×', '÷', '*', '/', '%', '^'].includes(value);
                if (isOperator) {
                    return {
                        ...state,
                        expression: state.result + value,
                        result: '',
                        error: null,
                        evaluated: false,
                    };
                }
                // Function or paren input after eval
                if (value.endsWith('(') || value === '(' || value === ')') {
                    return {
                        ...state,
                        expression: value,
                        result: '',
                        previousExpression: state.previousExpression,
                        error: null,
                        evaluated: false,
                    };
                }
                return {
                    ...state,
                    expression: value,
                    result: '',
                    previousExpression: state.previousExpression,
                    error: null,
                    evaluated: false,
                };
            }

            // Validate append
            if (state.expression && !canAppend(state.expression, value)) {
                return state;
            }

            return {
                ...state,
                expression: state.expression + value,
                error: null,
            };
        }

        case 'EQUALS': {
            if (!state.expression) return state;
            if (state.evaluated) return state;

            const res = calculate(state.expression);

            if (res.error) {
                return {
                    ...state,
                    error: res.error,
                };
            }

            return {
                ...state,
                result: res.display,
                previousExpression: `${state.expression} = ${res.display}`,
                error: null,
                evaluated: true,
            };
        }

        case 'DELETE': {
            if (state.evaluated) {
                return { ...initialState, previousExpression: state.previousExpression };
            }
            // Remove last character, or last function name if expression ends with a function call like "sin("
            let newExpr = state.expression;
            const funcMatch = newExpr.match(/(sin|cos|tan|asin|acos|atan|log|ln|sqrt|abs)\($/);
            if (funcMatch) {
                newExpr = newExpr.slice(0, -funcMatch[0].length);
            } else {
                newExpr = newExpr.slice(0, -1);
            }
            return {
                ...state,
                expression: newExpr,
                error: null,
            };
        }

        case 'CLEAR':
            return { ...initialState };

        case 'NEGATE': {
            if (state.evaluated && state.result) {
                const negated = state.result.startsWith('-')
                    ? state.result.slice(1)
                    : '-' + state.result;
                return {
                    ...state,
                    expression: negated,
                    result: '',
                    evaluated: false,
                };
            }
            if (state.expression) {
                const negated = state.expression.startsWith('-')
                    ? state.expression.slice(1)
                    : '-' + state.expression;
                return {
                    ...state,
                    expression: negated,
                };
            }
            return { ...state, expression: '-' };
        }

        case 'REUSE': {
            return {
                ...state,
                expression: action.value,
                result: '',
                error: null,
                evaluated: false,
            };
        }

        default:
            return state;
    }
}

// ─── App Component ───────────────────────────────────
export default function App() {
    const [state, dispatch] = useReducer(reducer, initialState);
    const [mode, setMode] = useState('standard');
    const [history, setHistory] = useState([]);
    const [historyOpen, setHistoryOpen] = useState(false);
    const [theme, setTheme] = useState('dark');

    // Keyboard support
    useKeyboard(dispatch);

    // Track history after equals
    const wrappedDispatch = useCallback((action) => {
        if (action.type === 'EQUALS') {
            // We need to compute the result here to capture for history
            dispatch(action);
        } else {
            dispatch(action);
        }
    }, []);

    // Use an effect-like pattern: capture result after evaluation
    const handleDispatch = useCallback((action) => {
        if (action.type === 'EQUALS' && state.expression && !state.evaluated) {
            const res = calculate(state.expression);
            if (!res.error) {
                setHistory((prev) => [
                    { expression: state.expression, result: res.display },
                    ...prev,
                ]);
            }
        }
        dispatch(action);
    }, [state.expression, state.evaluated]);

    const handleReuse = (item) => {
        dispatch({ type: 'REUSE', value: item.result });
        setHistoryOpen(false);
    };

    const handleClearHistory = () => {
        setHistory([]);
    };

    const toggleTheme = () => {
        setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
    };

    return (
        <div className={`app ${theme}`} id="app">
            <div className={`calculator ${mode === 'scientific' ? 'calculator-scientific' : ''}`} id="calculator">
                {/* Top Bar */}
                <div className="top-bar" id="top-bar">
                    <ModeToggle mode={mode} onToggle={setMode} />
                    <div className="top-bar-actions">
                        <button
                            className="icon-btn"
                            id="btn-history"
                            onClick={() => setHistoryOpen(!historyOpen)}
                            aria-label="Toggle history"
                            title="History"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <polyline points="12 6 12 12 16 14" />
                            </svg>
                        </button>
                        <button
                            className="icon-btn"
                            id="btn-theme"
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                            title="Toggle theme"
                        >
                            {theme === 'dark' ? (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="5" />
                                    <line x1="12" y1="1" x2="12" y2="3" />
                                    <line x1="12" y1="21" x2="12" y2="23" />
                                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                                    <line x1="1" y1="12" x2="3" y2="12" />
                                    <line x1="21" y1="12" x2="23" y2="12" />
                                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                                </svg>
                            ) : (
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Display */}
                <Display
                    expression={state.expression}
                    result={state.result}
                    error={state.error}
                    previousExpression={state.previousExpression}
                />

                {/* Keypad */}
                <Keypad dispatch={handleDispatch} mode={mode} />

                {/* History Panel */}
                <HistoryPanel
                    history={history}
                    isOpen={historyOpen}
                    onClose={() => setHistoryOpen(false)}
                    onReuse={handleReuse}
                    onClear={handleClearHistory}
                />
            </div>
        </div>
    );
}
