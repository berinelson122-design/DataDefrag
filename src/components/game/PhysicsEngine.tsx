import React, { useEffect, useRef, useState } from 'react';
import Matter from 'matter-js';
import { useGameStore } from '../../store/useGameStore';
import { DATA_CONFIG, DataType, INITIAL_TYPES } from '../../types/game';
import { audioService } from '../../services/AudioService';

const PhysicsEngine: React.FC = () => {
    const sceneRef = useRef<HTMLDivElement>(null);
    const engineRef = useRef(Matter.Engine.create());
    const renderRef = useRef<Matter.Render | null>(null);
    const { score, addScore, setGameOver, gameOver, nextType, setNextType } = useGameStore();

    const [containerWidth] = useState(400);
    const [containerHeight] = useState(600);
    const mergedIds = useRef(new Set<number>());

    useEffect(() => {
        if (!sceneRef.current) return;

        const engine = engineRef.current;
        const world = engine.world;

        const render = Matter.Render.create({
            element: sceneRef.current,
            engine: engine,
            options: {
                width: containerWidth,
                height: containerHeight,
                wireframes: false,
                background: 'transparent',
            },
        });

        renderRef.current = render;

        // Walls
        const wallOptions = { isStatic: true, render: { fillStyle: '#FF003C' } };
        const ground = Matter.Bodies.rectangle(containerWidth / 2, containerHeight + 10, containerWidth, 20, wallOptions);
        const leftWall = Matter.Bodies.rectangle(-10, containerHeight / 2, 20, containerHeight, wallOptions);
        const rightWall = Matter.Bodies.rectangle(containerWidth + 10, containerHeight / 2, 20, containerHeight, wallOptions);

        Matter.Composite.add(world, [ground, leftWall, rightWall]);

        // Collision handling
        Matter.Events.on(engine, 'collisionStart', (event) => {
            event.pairs.forEach((pair) => {
                const { bodyA, bodyB } = pair;

                if (mergedIds.current.has(bodyA.id) || mergedIds.current.has(bodyB.id)) {
                    return;
                }

                if (bodyA.label === bodyB.label && bodyA.label !== 'Rectangle Body' && !bodyA.isStatic && !bodyB.isStatic) {
                    const type = bodyA.label as DataType;
                    const config = DATA_CONFIG[type];

                    if (config.next) {
                        mergedIds.current.add(bodyA.id);
                        mergedIds.current.add(bodyB.id);

                        const nextType = config.next;
                        const pos = {
                            x: (bodyA.position.x + bodyB.position.x) / 2,
                            y: (bodyA.position.y + bodyB.position.y) / 2,
                        };

                        Matter.Composite.remove(world, [bodyA, bodyB]);

                        const nextConfig = DATA_CONFIG[nextType];
                        const newBody = Matter.Bodies.rectangle(pos.x, pos.y, nextConfig.size, nextConfig.size, {
                            label: nextType,
                            render: {
                                fillStyle: 'transparent',
                            },
                        });

                        Matter.Composite.add(world, newBody);
                        addScore(config.points);
                        audioService.playMerge();
                    }
                }
            });
        });

        // Game Over detection
        Matter.Events.on(engine, 'afterUpdate', () => {
             // Clear merged ids tracking each tick
             mergedIds.current.clear();

             const bodies = Matter.Composite.allBodies(world);
             let isOverflowing = false;
             for (let i = 0; i < bodies.length; i++) {
                 const body = bodies[i];
                 if (!body.isStatic && body.position.y < 80 && body.velocity.y > -0.1 && body.velocity.y < 0.1) {
                     // Need to wait slightly, but for now trigger if sitting at top
                     isOverflowing = true;
                     break;
                 }
             }
             if (isOverflowing && !gameOverRef.current) {
                 gameOverRef.current = true;
                 setGameOver(true);
             }
        });

        Matter.Render.run(render);
        const runner = Matter.Runner.create();
        Matter.Runner.run(runner, engine);

        // Custom drawing for labels and glow
        const context = render.context;
        Matter.Events.on(render, 'afterRender', () => {
            const bodies = Matter.Composite.allBodies(world);
            context.font = 'bold 14px "JetBrains Mono"';
            context.textAlign = 'center';
            context.textBaseline = 'middle';

            bodies.forEach(body => {
                if (body.isStatic) return;

                const type = body.label as DataType;
                const config = DATA_CONFIG[type];
                if (!config) return;

                context.save();
                context.translate(body.position.x, body.position.y);
                context.rotate(body.angle);

                // Neon Glow
                context.shadowBlur = 15;
                context.shadowColor = config.color;
                context.strokeStyle = config.color;
                context.lineWidth = 2;
                context.strokeRect(-config.size / 2, -config.size / 2, config.size, config.size);

                // Label
                context.shadowBlur = 0;
                context.fillStyle = config.color;
                context.fillText(config.label, 0, 0);

                context.restore();
            });
        });

        return () => {
            Matter.Render.stop(render);
            Matter.Runner.stop(runner);
            Matter.Events.off(engine, 'collisionStart');
            Matter.Events.off(engine, 'afterUpdate');
            Matter.Events.off(render, 'afterRender');
            Matter.Engine.clear(engine);
            render.canvas.remove();
        };
    }, []);

    const gameOverRef = useRef(gameOver);
    useEffect(() => {
        gameOverRef.current = gameOver;
    }, [gameOver]);

    const handleClick = (e: React.MouseEvent) => {
        if (gameOver) return;

        const rect = sceneRef.current?.getBoundingClientRect();
        if (!rect) return;

        const x = e.clientX - rect.left;
        const config = DATA_CONFIG[nextType];

        const newBody = Matter.Bodies.rectangle(x, 50, config.size, config.size, {
            label: nextType,
            render: { fillStyle: 'transparent' },
            restitution: 0.5,
        });

        Matter.Composite.add(engineRef.current.world, newBody);
        audioService.playDrop();

        // Prepare next type
        const nextIdx = Math.floor(Math.random() * INITIAL_TYPES.length);
        setNextType(INITIAL_TYPES[nextIdx]);
    };

    return (
        <div className="relative flex flex-col items-center justify-center h-screen bg-black">
            <div
                ref={sceneRef}
                className="brutalist-border cursor-crosshair overflow-hidden bg-zinc-950"
                style={{ width: containerWidth, height: containerHeight }}
                onClick={handleClick}
            />
            {gameOver && (
                <div className="absolute inset-0 bg-black/80 flex flex-center items-center justify-center z-50">
                    <div className="brutalist-border bg-black p-8 text-center">
                        <h2 className="text-4xl text-cyber-red mb-4 terminal-glow">SYSTEM OVERLOAD</h2>
                        <p className="text-red-violet mb-6">FINAL SCORE: {score}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="px-6 py-2 bg-cyber-red text-black font-bold hover:bg-red-violet transition-colors"
                        >
                            REBOOT
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PhysicsEngine;
