import React from 'react';

const Watermark: React.FC = () => {
    return (
        <div className="fixed bottom-4 right-4 z-50 font-mono text-xs text-red-violet opacity-50 tracking-widest pointer-events-none">
            ARCHITECT // VOID_WEAVER
        </div>
    );
};

export default Watermark;
