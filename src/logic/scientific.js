/**
 * Scientific calculator functions and constants
 */

export const SCIENTIFIC_FUNCTIONS = [
    { label: 'sin', value: 'sin(', type: 'function' },
    { label: 'cos', value: 'cos(', type: 'function' },
    { label: 'tan', value: 'tan(', type: 'function' },
    { label: 'log', value: 'log(', type: 'function' },
    { label: 'ln', value: 'ln(', type: 'function' },
    { label: '√', value: 'sqrt(', type: 'function' },
    { label: 'x²', value: '^2', type: 'power' },
    { label: 'xʸ', value: '^', type: 'power' },
    { label: 'π', value: 'π', type: 'constant' },
    { label: 'e', value: 'e', type: 'constant' },
    { label: '(', value: '(', type: 'paren' },
    { label: ')', value: ')', type: 'paren' },
];

export const STANDARD_KEYS = [
    { label: 'AC', value: 'AC', type: 'action', className: 'key-action' },
    { label: '⌫', value: 'DEL', type: 'action', className: 'key-action' },
    { label: '%', value: '%', type: 'operator', className: 'key-operator' },
    { label: '÷', value: '÷', type: 'operator', className: 'key-operator' },

    { label: '7', value: '7', type: 'number', className: 'key-number' },
    { label: '8', value: '8', type: 'number', className: 'key-number' },
    { label: '9', value: '9', type: 'number', className: 'key-number' },
    { label: '×', value: '×', type: 'operator', className: 'key-operator' },

    { label: '4', value: '4', type: 'number', className: 'key-number' },
    { label: '5', value: '5', type: 'number', className: 'key-number' },
    { label: '6', value: '6', type: 'number', className: 'key-number' },
    { label: '−', value: '-', type: 'operator', className: 'key-operator' },

    { label: '1', value: '1', type: 'number', className: 'key-number' },
    { label: '2', value: '2', type: 'number', className: 'key-number' },
    { label: '3', value: '3', type: 'number', className: 'key-number' },
    { label: '+', value: '+', type: 'operator', className: 'key-operator' },

    { label: '±', value: 'NEGATE', type: 'action', className: 'key-number' },
    { label: '0', value: '0', type: 'number', className: 'key-number' },
    { label: '.', value: '.', type: 'number', className: 'key-number' },
    { label: '=', value: '=', type: 'equals', className: 'key-equals' },
];
