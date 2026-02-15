/**
 * Expression validator
 * Validates calculator input to prevent malformed expressions
 */

/**
 * Check if the expression is valid for evaluation
 * @param {string} expression
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateExpression(expression) {
    if (!expression || expression.trim() === '') {
        return { valid: false, error: 'Empty expression' };
    }

    const str = expression.trim();

    // Check for consecutive operators (excluding unary minus)
    if (/[+\-×÷*/%^]{2,}/.test(str.replace(/(\d)\s*-/g, '$1-'))) {
        // Allow certain patterns like "(-" or "*-" for unary minus
        const cleaned = str.replace(/([×÷*/%^+])\s*-/g, '$1NEG');
        if (/[+\-×÷*/%^]{2,}/.test(cleaned)) {
            return { valid: false, error: 'Invalid operator sequence' };
        }
    }

    // Check balanced parentheses
    let depth = 0;
    for (const ch of str) {
        if (ch === '(') depth++;
        if (ch === ')') depth--;
        if (depth < 0) return { valid: false, error: 'Unmatched parenthesis' };
    }
    if (depth !== 0) {
        return { valid: false, error: 'Unmatched parenthesis' };
    }

    // Check expression doesn't end with an operator (except closing paren)
    if (/[+\-×÷*/%^]$/.test(str)) {
        return { valid: false, error: 'Expression ends with operator' };
    }

    // Check expression doesn't start with certain operators
    if (/^[×÷*/%^]/.test(str)) {
        return { valid: false, error: 'Expression starts with invalid operator' };
    }

    return { valid: true };
}

/**
 * Check if a character can be appended to the current expression
 */
export function canAppend(currentExpr, newChar) {
    const lastChar = currentExpr[currentExpr.length - 1];

    // Prevent consecutive dots
    if (newChar === '.') {
        // Check if current number already has a dot
        const parts = currentExpr.split(/[+\-×÷*/%^()]/);
        const lastPart = parts[parts.length - 1];
        if (lastPart && lastPart.includes('.')) {
            return false;
        }
    }

    // Prevent consecutive operators (allow unary minus)
    const operators = ['+', '-', '×', '÷', '*', '/', '%', '^'];
    if (operators.includes(newChar) && operators.includes(lastChar)) {
        if (newChar !== '-') return false;
    }

    return true;
}
