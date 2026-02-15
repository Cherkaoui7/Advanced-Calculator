import { useEffect } from 'react';

/**
 * Custom hook for keyboard input support.
 * Maps keyboard keys to calculator dispatch actions.
 */
export function useKeyboard(dispatch) {
    useEffect(() => {
        const handleKeyDown = (e) => {
            const key = e.key;

            // Numbers
            if (/^[0-9]$/.test(key)) {
                e.preventDefault();
                dispatch({ type: 'INPUT', value: key });
                return;
            }

            // Decimal
            if (key === '.') {
                e.preventDefault();
                dispatch({ type: 'INPUT', value: '.' });
                return;
            }

            // Operators
            if (key === '+') {
                e.preventDefault();
                dispatch({ type: 'INPUT', value: '+' });
                return;
            }
            if (key === '-') {
                e.preventDefault();
                dispatch({ type: 'INPUT', value: '-' });
                return;
            }
            if (key === '*') {
                e.preventDefault();
                dispatch({ type: 'INPUT', value: '×' });
                return;
            }
            if (key === '/') {
                e.preventDefault();
                dispatch({ type: 'INPUT', value: '÷' });
                return;
            }
            if (key === '%') {
                e.preventDefault();
                dispatch({ type: 'INPUT', value: '%' });
                return;
            }
            if (key === '^') {
                e.preventDefault();
                dispatch({ type: 'INPUT', value: '^' });
                return;
            }

            // Parentheses
            if (key === '(') {
                e.preventDefault();
                dispatch({ type: 'INPUT', value: '(' });
                return;
            }
            if (key === ')') {
                e.preventDefault();
                dispatch({ type: 'INPUT', value: ')' });
                return;
            }

            // Equals
            if (key === 'Enter' || key === '=') {
                e.preventDefault();
                dispatch({ type: 'EQUALS' });
                return;
            }

            // Delete
            if (key === 'Backspace') {
                e.preventDefault();
                dispatch({ type: 'DELETE' });
                return;
            }

            // Clear
            if (key === 'Escape' || key === 'Delete') {
                e.preventDefault();
                dispatch({ type: 'CLEAR' });
                return;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [dispatch]);
}
