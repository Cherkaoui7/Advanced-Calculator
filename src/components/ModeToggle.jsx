import React from 'react';

/**
 * ModeToggle — switches between Standard and Scientific modes
 */
export default function ModeToggle({ mode, onToggle }) {
    return (
        <div className="mode-toggle" id="mode-toggle">
            <button
                className={`mode-btn ${mode === 'standard' ? 'mode-active' : ''}`}
                id="mode-standard"
                onClick={() => onToggle('standard')}
            >
                Standard
            </button>
            <button
                className={`mode-btn ${mode === 'scientific' ? 'mode-active' : ''}`}
                id="mode-scientific"
                onClick={() => onToggle('scientific')}
            >
                Scientific
            </button>
        </div>
    );
}
