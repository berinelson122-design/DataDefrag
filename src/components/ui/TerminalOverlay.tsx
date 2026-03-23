import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { DATA_CONFIG } from '../../types/game';

const TerminalOverlay: React.FC = () => {
    const { score, nextType } = useGameStore();

    return (
        <div className="absolute top-4 left-4 z-40 flex flex-col gap-4 font-mono">
            <div className="brutalist-border bg-black p-4 inline-block">
                <div className="text-red-violet text-xs mb-1">// STATUS: DEFRAGGING</div>
                <div className="text-cyber-red text-3xl font-bold tracking-tighter">
                    SCORE: {score.toString().padStart(8, '0')}
                </div>
            </div>

            <div className="brutalist-border bg-black p-4 inline-block">
                <div className="text-red-violet text-xs mb-1">// NEXT_PACKAGE</div>
                <div className="flex items-center gap-4">
                    <div
                        className="w-8 h-8 border-2"
                        style={{
                            borderColor: DATA_CONFIG[nextType].color,
                            boxShadow: `0 0 10px ${DATA_CONFIG[nextType].color}`
                        }}
                    />
                    <span style={{ color: DATA_CONFIG[nextType].color }}>{nextType}</span>
                </div>
            </div>
        </div>
    );
};

export default TerminalOverlay;
