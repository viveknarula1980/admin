"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Matter, { Bodies, Body, Composite, Engine, Events, Runner, World } from "matter-js";

interface PlinkoGameAreaProps {
    multipliers: string[];
    rows: number;
    riskLevel: string;
    balls: number;
    isPlaying: boolean;
    dropToken: number;
    onBallLanded: (ballIndex: number, slotIndex: number, multiplier: number) => void;
    onRunComplete: () => void;
}

const CANVAS_HEIGHT = 600;

interface Layout {
    width: number;
    height: number;
    isMobile: boolean;
    marginX: number;
    topOffset: number;
    bottomOffset: number;
    rowCount: number;
    colCountAtBottom: number;
    boardWidth: number;
    horizontalGap: number;
    verticalGap: number;
    maxPegsInRow: number;
    actualBoardWidth: number;
    boardStartX: number;
    bucketY: number;
    bucketWidth: number;
    pegRadius: number;
    ballRadius: number;
    multiplierButtonHeight: number; // New: height for multiplier buttons
}

function parseMultiplier(value: string): number {
    return parseFloat(value.replace(/x/i, ""));
}

const PlinkoGameArea: React.FC<PlinkoGameAreaProps> = ({ multipliers, rows, riskLevel, balls, isPlaying, dropToken, onBallLanded, onRunComplete }) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    const engineRef = useRef<Engine | null>(null);
    const runnerRef = useRef<Runner | null>(null);
    const rafStopRef = useRef<boolean>(false);

    const pegsRef = useRef<Body[]>([]);
    const bucketSensorsRef = useRef<Body[]>([]);
    const ballsRef = useRef<Body[]>([]);
    const ballTrailsRef = useRef<Map<number, { x: number; y: number }[]>>(new Map());
    const landingEffectsRef = useRef<{ x: number; y: number; multiplier: number; timestamp: number }[]>([]);
    const landedCountRef = useRef<number>(0);
    const plannedTotalRef = useRef<number>(0);

    const [layout, setLayout] = useState<Layout | null>(null);

    const numericMultipliers = useMemo(() => multipliers.map(parseMultiplier), [multipliers]);

    const computeLayout = useCallback((rowsParam: number): Layout | null => {
        const container = containerRef.current;
        const canvas = canvasRef.current;
        if (!container || !canvas) return null;

        const rect = container.getBoundingClientRect();
        const width = Math.floor(rect.width);
        const height = CANVAS_HEIGHT;

        canvas.width = width;
        canvas.height = height;

        const isMobile = width < 768;
        const marginX = isMobile ? 20 : 40;
        const topOffset = isMobile ? 40 : 60;

        // Reduced bottom offset to minimize gap
        const multiplierButtonHeight = isMobile ? 25 : 25;
        const bottomOffset = multiplierButtonHeight + 10; // Just enough space for buttons + small padding

        const rowCount = rowsParam;
        const colCountAtBottom = rowCount + 1;

        const boardWidth = width - marginX * 2;

        const horizontalGap = boardWidth / (rowCount + (isMobile ? 8 : 16));
        const verticalGap = (height - topOffset - bottomOffset) / (rowCount + (isMobile ? 1.5 : 2));

        const maxPegsInRow = rowCount + 2;
        const actualBoardWidth = (maxPegsInRow - 1) * horizontalGap;
        const boardStartX = marginX + (boardWidth - actualBoardWidth) / 2;

        // Position buckets closer to the bottom
        const bucketY = height - bottomOffset - multiplierButtonHeight / 2;
        const bucketWidth = actualBoardWidth / colCountAtBottom;

        const basePegRadius = isMobile ? 3 : 4;
        const maxPegRadius = isMobile ? 5 : 6;
        const pegRadius = Math.max(basePegRadius, Math.min(maxPegRadius, boardWidth / (colCountAtBottom * (isMobile ? 10 : 14))));

        const baseBallRadius = isMobile ? 4 : 4;
        const maxBallRadius = isMobile ? 7 : 6;
        const ballRadius = Math.max(baseBallRadius, Math.min(maxBallRadius, actualBoardWidth / (isMobile ? 80 : 95)));

        return {
            width,
            height,
            isMobile,
            marginX,
            topOffset,
            bottomOffset,
            rowCount,
            colCountAtBottom,
            boardWidth,
            horizontalGap,
            verticalGap,
            maxPegsInRow,
            actualBoardWidth,
            boardStartX,
            bucketY,
            bucketWidth,
            pegRadius,
            ballRadius,
            multiplierButtonHeight,
        };
    }, []);

    const clearWorld = useCallback(() => {
        const engine = engineRef.current;
        if (!engine) return;
        const world = engine.world;
        Composite.clear(world, false, true);
        pegsRef.current = [];
        bucketSensorsRef.current = [];
        ballsRef.current = [];
        ballTrailsRef.current.clear();
        landingEffectsRef.current = [];
        landedCountRef.current = 0;
    }, []);

    const buildBoard = useCallback((L: Layout | null) => {
        if (!L) return;
        const engine = engineRef.current;
        if (!engine) return;
        const world = engine.world;

        // Walls aligned to the actual peg area
        const leftWall = Bodies.rectangle(L.boardStartX - 10, L.height / 2, 20, L.height, {
            isStatic: true,
            restitution: 0.2,
            label: "wall",
        });
        const rightWall = Bodies.rectangle(L.boardStartX + L.actualBoardWidth + 10, L.height / 2, 20, L.height, {
            isStatic: true,
            restitution: 0.2,
            label: "wall",
        });
        const floor = Bodies.rectangle(L.width / 2, L.height - 10, L.width, 20, {
            isStatic: true,
            label: "floor",
        });
        World.add(world, [leftWall, rightWall, floor]);

        // Buckets/sensors positioned right above the multiplier buttons
        const sensors: Body[] = [];
        for (let i = 0; i < L.colCountAtBottom; i++) {
            const x = L.boardStartX + (i + 0.5) * L.bucketWidth;
            const sensor: Body = Bodies.rectangle(x, L.bucketY, L.bucketWidth, 10, {
                isStatic: true,
                isSensor: true,
                label: `bucket-${i}`,
            });
            (sensor as any).slotIndex = i;
            sensors.push(sensor);
        }
        World.add(world, sensors);
        bucketSensorsRef.current = sensors;

        // Peg grid (triangular, staggered by row count)
        const pegs: Body[] = [];
        for (let row = 0; row < L.rowCount; row++) {
            const y = L.topOffset + L.verticalGap * (row + 1);
            const pegsInThisRow = row + 3;
            const rowWidth = (pegsInThisRow - 1) * L.horizontalGap;
            const startX = L.boardStartX + (L.actualBoardWidth - rowWidth) / 2;
            for (let col = 0; col < pegsInThisRow; col++) {
                const x = startX + col * L.horizontalGap;
                const peg = Bodies.circle(x, y, L.pegRadius, {
                    isStatic: true,
                    restitution: 0.35,
                    friction: 0.01,
                    label: "peg",
                });
                pegs.push(peg);
            }
        }
        World.add(world, pegs);
        pegsRef.current = pegs;
    }, []);

    const draw = useCallback((L: Layout | null) => {
        if (!L) return;
        const canvas = canvasRef.current;
        const engine = engineRef.current;
        if (!canvas || !engine) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const { width, height } = L;
        ctx.clearRect(0, 0, width, height);

        // Subtle background gradient
        const bgGradient = ctx.createRadialGradient(width / 2, height / 2, 100, width / 2, height / 2, height);
        bgGradient.addColorStop(0, "rgba(255,255,255,0.03)");
        bgGradient.addColorStop(1, "rgba(255,255,255,0.01)");
        ctx.fillStyle = bgGradient;
        ctx.fillRect(0, 0, width, height);

        // Pegs with glow
        pegsRef.current.forEach((peg) => {
            const radius = (peg as any).circleRadius ?? L.pegRadius;
            const gradient = ctx.createRadialGradient(peg.position.x, peg.position.y, 0, peg.position.x, peg.position.y, radius * 2);
            gradient.addColorStop(0, "rgba(255, 77, 143, 0.2)");
            gradient.addColorStop(1, "rgba(255, 77, 143, 0)");
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(peg.position.x, peg.position.y, radius * 2, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "rgba(255, 77, 143, 0.9)";
            ctx.beginPath();
            ctx.arc(peg.position.x, peg.position.y, radius, 0, Math.PI * 2);
            ctx.fill();
        });

        // Ball trails & balls
        ballsRef.current.forEach((ball) => {
            const radius = (ball as any).circleRadius ?? L.ballRadius;
            const ballIndex = (ball as any).ballIndex as number;

            if (!ballTrailsRef.current.has(ballIndex)) ballTrailsRef.current.set(ballIndex, []);
            const trail = ballTrailsRef.current.get(ballIndex)!;
            trail.push({ x: ball.position.x, y: ball.position.y });
            if (trail.length > 8) trail.shift();

            // Trail
            if (trail.length > 1) {
                ctx.strokeStyle = "rgba(151, 71, 255, 0.3)";
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(trail[0].x, trail[0].y);
                for (let i = 1; i < trail.length; i++) {
                    const alpha = (i / trail.length) * 0.3;
                    ctx.globalAlpha = alpha;
                    ctx.lineTo(trail[i].x, trail[i].y);
                }
                ctx.stroke();
                ctx.globalAlpha = 1;
            }

            // Glow
            const glow = ctx.createRadialGradient(ball.position.x, ball.position.y, 0, ball.position.x, ball.position.y, radius * 3);
            glow.addColorStop(0, "rgba(151, 71, 255, 0.4)");
            glow.addColorStop(0.5, "rgba(151, 71, 255, 0.2)");
            glow.addColorStop(1, "rgba(151, 71, 255, 0)");
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(ball.position.x, ball.position.y, radius * 3, 0, Math.PI * 2);
            ctx.fill();

            // Ball
            const time = Date.now() * 0.005;
            const pulseScale = 1 + Math.sin(time + ballIndex) * 0.1;
            ctx.fillStyle = "rgba(151, 71, 255, 0.95)";
            ctx.beginPath();
            ctx.arc(ball.position.x, ball.position.y, radius * pulseScale, 0, Math.PI * 2);
            ctx.fill();

            // Highlight
            ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
            ctx.beginPath();
            ctx.arc(ball.position.x - radius * 0.3, ball.position.y - radius * 0.3, radius * 0.4, 0, Math.PI * 2);
            ctx.fill();
        });

        // Minimal bucket guides - just subtle lines to indicate slots
        for (let i = 0; i <= L.colCountAtBottom; i++) {
            const x = L.boardStartX + L.bucketWidth * i;
            ctx.strokeStyle = "rgba(151, 71, 255, 0.15)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x, L.bucketY - 20);
            ctx.lineTo(x, L.bucketY + 10);
            ctx.stroke();
        }

        // Landing popups
        const now = Date.now();
        landingEffectsRef.current = landingEffectsRef.current.filter((e) => {
            const age = now - e.timestamp;
            if (age > 1000) return false;
            const progress = age / 1000;
            const alpha = 1 - progress;
            const scale = 1 + progress * 2;
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = e.multiplier >= 2 ? "#ff4d8f" : e.multiplier >= 1 ? "#9747ff" : "#666";
            ctx.font = `bold ${12 * scale}px Arial`;
            ctx.textAlign = "center";
            ctx.fillText(`${e.multiplier.toFixed(2)}x`, e.x, e.y - progress * 30);
            ctx.restore();
            return true;
        });
    }, []);

    const startEngine = useCallback(() => {
        if (engineRef.current) return;
        const engine = Engine.create({
            enableSleeping: true,
            constraintIterations: 4,
            positionIterations: 8,
            velocityIterations: 8,
        });
        engine.gravity.y = 0.6;
        engine.gravity.scale = 0.001;
        engineRef.current = engine;

        const runner = Runner.create();
        runnerRef.current = runner;

        const tick = () => {
            if (!engineRef.current || rafStopRef.current) return;
            Runner.tick(runner, engineRef.current, 1000 / 60);
            draw(layoutRef.current);
            requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    }, [draw]);

    const layoutRef = useRef<Layout | null>(null);
    useEffect(() => {
        layoutRef.current = layout;
    }, [layout]);

    const collisionHandlerRef = useRef<((event: Matter.IEventCollision<Engine>) => void) | null>(null);
    const setupCollisions = useCallback(() => {
        const engine = engineRef.current;
        if (!engine) return;

        if (collisionHandlerRef.current) {
            Events.off(engine, "collisionStart", collisionHandlerRef.current as any);
            collisionHandlerRef.current = null;
        }

        const handler = (event: Matter.IEventCollision<Engine>) => {
            for (const pair of event.pairs) {
                const a = pair.bodyA;
                const b = pair.bodyB;
                const aLabel = typeof a.label === "string" ? a.label : "";
                const bLabel = typeof b.label === "string" ? b.label : "";

                const ball = aLabel === "ball" ? a : bLabel === "ball" ? b : null;
                const sensor = aLabel.startsWith("bucket-") ? a : bLabel.startsWith("bucket-") ? b : null;
                if (ball && sensor) {
                    const slotIndex = (sensor as any).slotIndex as number;
                    const multiplier = numericMultipliers[slotIndex] ?? 1;
                    const ballIndex = (ball as any).ballIndex as number;

                    if ((ball as any).landed) continue;
                    (ball as any).landed = true;

                    landingEffectsRef.current.push({
                        x: ball.position.x,
                        y: ball.position.y,
                        multiplier,
                        timestamp: Date.now(),
                    });

                    onBallLanded(ballIndex, slotIndex, multiplier);

                    setTimeout(() => {
                        try {
                            Composite.remove(engine.world, ball);
                        } catch {}
                        ballsRef.current = ballsRef.current.filter((bdy) => bdy !== ball);
                        ballTrailsRef.current.delete(ballIndex);
                        landedCountRef.current += 1;
                        if (landedCountRef.current >= plannedTotalRef.current) {
                            onRunComplete();
                        }
                    }, 150);
                }
            }
        };

        collisionHandlerRef.current = handler;
        Events.on(engine, "collisionStart", handler as any);
    }, [numericMultipliers, onBallLanded, onRunComplete]);

    const dropBalls = useCallback((count: number, L: Layout | null) => {
        const engine = engineRef.current;
        if (!engine || !L) return;
        const world = engine.world;

        plannedTotalRef.current = count;
        landedCountRef.current = 0;

        const startX = L.boardStartX + L.actualBoardWidth / 2;
        const startY = 30;

        const dropInterval = count > 1 ? Math.max(100, 800 / count) : 0;

        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                if (!engine.world) return;
                const jitter = (Math.random() - 0.5) * Math.min(10, L.boardWidth * 0.02);
                const ball: Body = Bodies.circle(startX + jitter, startY, L.ballRadius, {
                    restitution: 0.3,
                    friction: 0.002,
                    frictionAir: 0.001,
                    density: 0.3,
                    label: "ball",
                    collisionFilter: { group: 0, category: 0x0002, mask: 0xffff },
                });
                const initialVel = (Math.random() - 0.5) * 0.25;
                Body.setVelocity(ball, { x: initialVel, y: 0 });
                (ball as any).ballIndex = i;
                ballsRef.current.push(ball);
                World.add(world, ball);
            }, i * dropInterval);
        }
    }, []);

    // Mount: start engine, initial layout, board build, collisions
    useEffect(() => {
        startEngine();

        const L = computeLayout(rows);
        setLayout(L);
        clearWorld();
        buildBoard(L);
        setupCollisions();

        let resizeRaf = 0 as number | any;
        const onResize = () => {
            cancelAnimationFrame(resizeRaf);
            resizeRaf = requestAnimationFrame(() => {
                const newLayout = computeLayout(rows);
                setLayout(newLayout);
                clearWorld();
                buildBoard(newLayout);
            });
        };
        window.addEventListener("resize", onResize);

        return () => {
            window.removeEventListener("resize", onResize);
            rafStopRef.current = true;
            const engine = engineRef.current;
            if (engine && collisionHandlerRef.current) {
                Events.off(engine, "collisionStart", collisionHandlerRef.current as any);
            }
            engineRef.current = null;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Rebuild board when rows change
    useEffect(() => {
        const L = computeLayout(rows);
        setLayout(L);
        clearWorld();
        buildBoard(L);
        setupCollisions();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [rows]);

    // Trigger drops when token changes and playing
    useEffect(() => {
        if (!isPlaying) return;
        if (balls <= 0) return;
        dropBalls(balls, layoutRef.current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dropToken]);

    return (
        <div className="flex-1">
            <div ref={containerRef} className="glass rounded-xl border border-purple/20 h-[600px] relative overflow-hidden">
                <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

                {/* Top HUD */}
                <div className="absolute top-3 left-3 bg-background-secondary/80 backdrop-blur-sm rounded-lg px-3 py-1.5 border border-purple/30 text-xs">
                    <div className="text-soft">
                        Rows: <span className="text-light font-bold">{rows}</span>
                    </div>
                    <div className="text-soft">
                        Risk: <span className="text-light font-bold">{riskLevel}</span>
                    </div>
                </div>

                {/* Multiplier buttons positioned directly below buckets with minimal gap */}
                {layout && (
                    <div
                        className="absolute flex gap-[2px]"
                        style={{
                            bottom: "50px", // Small padding from bottom
                            left: `${layout.boardStartX}px`,
                            width: `${layout.actualBoardWidth}px`,
                        }}
                    >
                        {multipliers.map((multiplier, index) => (
                            <div
                                key={index}
                                className={`flex-1 flex items-center justify-center text-center py-1 text-[10px] xs:text-xs sm:text-[9px] font-bold rounded ${
                                    index === 0 || index === multipliers.length - 1
                                        ? "bg-neon-pink text-light"
                                        : index === 1 || index === multipliers.length - 2
                                        ? "bg-purple text-light"
                                        : index === 2 || index === multipliers.length - 3
                                        ? "bg-purple/70 text-light"
                                        : "bg-background/40 text-soft border border-purple/20"
                                }`}
                                style={{
                                    height: `${layout.multiplierButtonHeight}px`,
                                }}
                                title={`Slot ${index + 1}`}
                            >
                                {multiplier}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default PlinkoGameArea;
