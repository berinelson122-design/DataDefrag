import React, { useEffect } from 'react';
import PhysicsEngine from './components/game/PhysicsEngine';
import TerminalOverlay from './components/ui/TerminalOverlay';
import Watermark from './components/layout/Watermark';

const App: React.FC = () => {
    useEffect(() => {
        console.log(
            "%c DATA_DEFRAG // TECHNICAL_WIZARD_ACTIVE",
            "color: #FF003C; font-weight: bold; font-size: 14px; background: black; padding: 4px; border: 2px solid #E056FD"
        );
    }, []);

    return (
        <main className="relative w-full h-screen bg-black overflow-hidden font-mono">
            <div className="scanlines absolute inset-0 pointer-events-none" />

            <TerminalOverlay />
            <PhysicsEngine />
            <Watermark />
        </main>

    );
};

export default App;
