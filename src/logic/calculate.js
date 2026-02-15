/**
 * Advanced Calculator — Expression Parser & Evaluator
 * Custom tokenizer + recursive descent parser (no eval)
 * Supports: +, -, *, /, %, parentheses, operator precedence
 */

/**
 * Tokenize an expression string into an array of tokens.
 * Tokens: numbers, operators, parentheses, functions, constants
 */
export function tokenize(expr) {
    const tokens = [];
    let i = 0;
    const str = expr.replace(/\s+/g, '');

    while (i < str.length) {
        const ch = str[i];

        // Numbers (including decimals)
        if (/[0-9]/.test(ch) || (ch === '.' && i + 1 < str.length && /[0-9]/.test(str[i + 1]))) {
            let num = '';
            while (i < str.length && (/[0-9]/.test(str[i]) || str[i] === '.')) {
                num += str[i];
                i++;
            }
            tokens.push({ type: 'number', value: parseFloat(num) });
            continue;
        }

        // Operators
        if ('+-*/%^'.includes(ch)) {
            // Handle unary minus/plus
            if ((ch === '-' || ch === '+') &&
                (tokens.length === 0 ||
                    tokens[tokens.length - 1].type === 'operator' ||
                    tokens[tokens.length - 1].type === 'lparen')) {
                let num = ch === '-' ? '-' : '';
                i++;
                while (i < str.length && (/[0-9]/.test(str[i]) || str[i] === '.')) {
                    num += str[i];
                    i++;
                }
                if (num === '-' || num === '') {
                    // It's just an operator, not unary
                    tokens.push({ type: 'operator', value: ch });
                    continue;
                }
                tokens.push({ type: 'number', value: parseFloat(num) });
                continue;
            }
            tokens.push({ type: 'operator', value: ch });
            i++;
            continue;
        }

        if (ch === '×') {
            tokens.push({ type: 'operator', value: '*' });
            i++;
            continue;
        }

        if (ch === '÷') {
            tokens.push({ type: 'operator', value: '/' });
            i++;
            continue;
        }

        // Parentheses
        if (ch === '(') {
            tokens.push({ type: 'lparen' });
            i++;
            continue;
        }
        if (ch === ')') {
            tokens.push({ type: 'rparen' });
            i++;
            continue;
        }

        // Named functions & constants
        const remaining = str.slice(i);

        // Constants
        if (remaining.startsWith('π')) {
            tokens.push({ type: 'number', value: Math.PI });
            i += 1;
            continue;
        }
        if (remaining.startsWith('e') && (i + 1 >= str.length || !/[a-z]/i.test(str[i + 1]))) {
            tokens.push({ type: 'number', value: Math.E });
            i += 1;
            continue;
        }

        // Functions
        const funcMatch = remaining.match(/^(sin|cos|tan|asin|acos|atan|log|ln|sqrt|abs)/);
        if (funcMatch) {
            tokens.push({ type: 'function', value: funcMatch[1] });
            i += funcMatch[1].length;
            continue;
        }

        // Skip unknown characters
        i++;
    }

    return tokens;
}

/**
 * Recursive descent parser with proper operator precedence.
 * Grammar:
 *   Expr       -> Term ((+|-) Term)*
 *   Term       -> Power ((*|/|%) Power)*
 *   Power      -> Unary (^ Unary)*
 *   Unary      -> (-) Unary | Function
 *   Function   -> funcName ( Expr ) | Primary
 *   Primary    -> number | ( Expr )
 */
export function parse(tokens) {
    let pos = 0;

    function peek() {
        return tokens[pos] || null;
    }

    function consume() {
        return tokens[pos++];
    }

    function parseExpression() {
        let left = parseTerm();
        while (peek() && peek().type === 'operator' && (peek().value === '+' || peek().value === '-')) {
            const op = consume().value;
            const right = parseTerm();
            left = { type: 'binary', op, left, right };
        }
        return left;
    }

    function parseTerm() {
        let left = parsePower();
        while (peek() && peek().type === 'operator' && (peek().value === '*' || peek().value === '/' || peek().value === '%')) {
            const op = consume().value;
            const right = parsePower();
            left = { type: 'binary', op, left, right };
        }
        return left;
    }

    function parsePower() {
        let left = parseUnary();
        while (peek() && peek().type === 'operator' && peek().value === '^') {
            consume();
            const right = parseUnary();
            left = { type: 'binary', op: '^', left, right };
        }
        return left;
    }

    function parseUnary() {
        if (peek() && peek().type === 'operator' && peek().value === '-') {
            consume();
            const operand = parseUnary();
            return { type: 'unary', op: '-', operand };
        }
        return parseFunction();
    }

    function parseFunction() {
        if (peek() && peek().type === 'function') {
            const funcName = consume().value;
            // Expect '('
            if (peek() && peek().type === 'lparen') {
                consume();
                const arg = parseExpression();
                if (peek() && peek().type === 'rparen') {
                    consume();
                }
                return { type: 'func', name: funcName, arg };
            }
            // If no parentheses, just apply to next primary
            const arg = parsePrimary();
            return { type: 'func', name: funcName, arg };
        }
        return parsePrimary();
    }

    function parsePrimary() {
        const token = peek();

        if (!token) {
            throw new Error('Unexpected end of expression');
        }

        if (token.type === 'number') {
            consume();
            return { type: 'number', value: token.value };
        }

        if (token.type === 'lparen') {
            consume();
            const expr = parseExpression();
            if (peek() && peek().type === 'rparen') {
                consume();
            }
            return expr;
        }

        throw new Error(`Unexpected token: ${JSON.stringify(token)}`);
    }

    const ast = parseExpression();

    if (pos < tokens.length) {
        throw new Error('Unexpected tokens after expression');
    }

    return ast;
}

/**
 * Evaluate an AST node.
 */
export function evaluateAST(node, useDegrees = true) {
    if (!node) throw new Error('Invalid expression');

    if (node.type === 'number') {
        return node.value;
    }

    if (node.type === 'unary') {
        const val = evaluateAST(node.operand, useDegrees);
        if (node.op === '-') return -val;
        return val;
    }

    if (node.type === 'binary') {
        const left = evaluateAST(node.left, useDegrees);
        const right = evaluateAST(node.right, useDegrees);

        switch (node.op) {
            case '+': return left + right;
            case '-': return left - right;
            case '*': return left * right;
            case '/':
                if (right === 0) throw new Error('Cannot divide by zero');
                return left / right;
            case '%': return left % right;
            case '^': return Math.pow(left, right);
            default: throw new Error(`Unknown operator: ${node.op}`);
        }
    }

    if (node.type === 'func') {
        const arg = evaluateAST(node.arg, useDegrees);
        const toRad = useDegrees ? (a) => (a * Math.PI) / 180 : (a) => a;
        const fromRad = useDegrees ? (a) => (a * 180) / Math.PI : (a) => a;

        switch (node.name) {
            case 'sin': return Math.sin(toRad(arg));
            case 'cos': return Math.cos(toRad(arg));
            case 'tan': return Math.tan(toRad(arg));
            case 'asin': return fromRad(Math.asin(arg));
            case 'acos': return fromRad(Math.acos(arg));
            case 'atan': return fromRad(Math.atan(arg));
            case 'log': return Math.log10(arg);
            case 'ln': return Math.log(arg);
            case 'sqrt':
                if (arg < 0) throw new Error('Cannot take square root of negative number');
                return Math.sqrt(arg);
            case 'abs': return Math.abs(arg);
            default: throw new Error(`Unknown function: ${node.name}`);
        }
    }

    throw new Error('Invalid AST node');
}

/**
 * Main calculate function
 * @param {string} expression - The math expression to evaluate
 * @param {boolean} useDegrees - Whether trig functions use degrees (true) or radians (false)
 * @returns {{ result: number, display: string } | { error: string }}
 */
export function calculate(expression, useDegrees = true) {
    try {
        if (!expression || expression.trim() === '') {
            return { error: 'Empty expression' };
        }

        const tokens = tokenize(expression);

        if (tokens.length === 0) {
            return { error: 'Invalid expression' };
        }

        const ast = parse(tokens);
        const result = evaluateAST(ast, useDegrees);

        if (!isFinite(result)) {
            return { error: 'Math Error' };
        }

        // Format result: remove trailing zeros, max 10 decimal places
        const display = parseFloat(result.toFixed(10)).toString();

        return { result: parseFloat(display), display };
    } catch (e) {
        return { error: e.message || 'Error' };
    }
}
