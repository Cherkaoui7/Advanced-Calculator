import React from 'react';

/**
 * Display component — shows current expression and result
 */
export default function Display({ expression, result, error, previousExpression }) {
    return (
        <div className="display" id="calculator-display">
            <div className="display-previous" id="display-previous">
                {previousExpression || '\u00A0'}
            </div>
            <div className={`display-expression ${error ? 'display-error' : ''}`} id="display-expression">
                {error || expression || '0'}
            </div>
            <div className={`display-result ${result ? 'display-result-visible' : ''}`} id="display-result">
                {result ? `= ${result}` : '\u00A0'}
            </div>
        </div>
    );
}
