import React from 'react';

/**
 * HistoryPanel — slide-in panel showing calculation history
 */
export default function HistoryPanel({ history, isOpen, onClose, onReuse, onClear }) {
    return (
        <div className={`history-panel ${isOpen ? 'history-open' : ''}`} id="history-panel">
            <div className="history-header">
                <h3>History</h3>
                <div className="history-header-actions">
                    {history.length > 0 && (
                        <button
                            className="history-clear-btn"
                            id="history-clear"
                            onClick={onClear}
                            aria-label="Clear history"
                        >
                            Clear
                        </button>
                    )}
                    <button
                        className="history-close-btn"
                        id="history-close"
                        onClick={onClose}
                        aria-label="Close history"
                    >
                        ✕
                    </button>
                </div>
            </div>

            <div className="history-list" id="history-list">
                {history.length === 0 ? (
                    <div className="history-empty">
                        <span className="history-empty-icon">📋</span>
                        <p>No calculations yet</p>
                    </div>
                ) : (
                    history.map((item, index) => (
                        <button
                            key={index}
                            className="history-item"
                            id={`history-item-${index}`}
                            onClick={() => onReuse(item)}
                            aria-label={`Reuse: ${item.expression} = ${item.result}`}
                        >
                            <span className="history-expression">{item.expression}</span>
                            <span className="history-result">= {item.result}</span>
                        </button>
                    ))
                )}
            </div>
        </div>
    );
}
