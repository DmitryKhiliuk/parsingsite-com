'use client'
import React, { useEffect, useRef } from 'react';
import { Bodies, Body, Composite, Engine, Events, Mouse, MouseConstraint, Render, Runner, World } from 'matter-js';
import {JSX} from "react/jsx-runtime";
import IntrinsicAttributes = JSX.IntrinsicAttributes;

interface BallsProps {
    colorBall: any
}

export const Balls2 = ({colorBall}:BallsProps) => {
    const scene = useRef<HTMLDivElement>(null);
    const engine = useRef<Engine | null>(null);
    const render = useRef<Render | null>(null);
    const cursorBall = useRef<any>(null); // Ref для шара, привязанного к курсору

    useEffect(() => {
        const updateCanvasSize = () => {
            if (render.current) {
                const canvas = render.current.canvas;
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;

                // Update boundaries based on new canvas dimensions
                let { width, height } = canvas;

                // Remove existing boundaries before adjusting
                Composite.remove(engine.current!.world, engine.current!.world.bodies.filter(body => body.label === 'boundary'));

                // Calculate boundaries dynamically based on window size
                const boundaryThickness = Math.min(width, height) * 0.02; // 2% of smaller dimension
                const halfBoundaryThickness = boundaryThickness / 2;
                const boundaries = [
                    Bodies.rectangle(width / 2, -halfBoundaryThickness, width + boundaryThickness, boundaryThickness, { isStatic: true, label: 'boundary', render: { visible: false } }),
                    Bodies.rectangle(width / 2, height + halfBoundaryThickness, width + boundaryThickness, boundaryThickness, { isStatic: true, label: 'boundary', render: { visible: false } }),
                    Bodies.rectangle(width + halfBoundaryThickness, height / 2, boundaryThickness, height + boundaryThickness, { isStatic: true, label: 'boundary', render: { strokeStyle: 'rgba(255, 255, 255, 0)' } }),
                    Bodies.rectangle(-halfBoundaryThickness, height / 2, boundaryThickness, height + boundaryThickness, { isStatic: true, label: 'boundary', render: { strokeStyle: 'rgba(255, 255, 255, 0)' } }),
                ];

                Composite.add(engine.current!.world, boundaries);
            }
        };

        // create engine
        engine.current = Engine.create();
        const world = engine.current.world;

        // set gravity to zero
        engine.current.world.gravity.y = 0;

        // create renderer
        render.current = Render.create({
            element: scene.current!,
            engine: engine.current,
            options: {
                width: window.innerWidth-22,
                height: window.innerHeight,
                showAngleIndicator: false,
                showCollisions: false,
                showVelocity: false,
                wireframes: false,
            },
        });

        if (render.current.canvas) {
            render.current.canvas.classList.add('canvas-bg')
        }

        Render.run(render.current);

        // create runner
        const runner = Runner.create();
        Runner.run(runner, engine.current);

        // add bodies
        const rest = 0.9;
        const space = window.innerWidth / 5;

        const circles = [
            Bodies.circle(100 + space * 0, 150, 50, { restitution: rest, label: 'Circle Body' }),
            Bodies.circle(100 + space * 1, 150, 100, { restitution: rest, label: 'Circle Body' }),
            Bodies.circle(100 + space * 2, 150, 50, { restitution: rest, label: 'Circle Body' }),
            Bodies.circle(100 + space * 3, 150, 100, { restitution: rest, label: 'Circle Body' }),
            Bodies.circle(100 + space * 4, 150, 50, { restitution: rest, label: 'Circle Body' }),
            Bodies.circle(100 + space * 2, 150, 50, { restitution: rest, label: 'Circle Body' }),
            Bodies.circle(100 + space * 3, 150, 100, { restitution: rest, label: 'Circle Body' }),
            Bodies.circle(100 + space * 4, 150, 50, { restitution: rest, label: 'Circle Body' }),
        ];

        // Before render function in the useEffect
        Events.on(render.current, 'beforeRender', () => {
            const bodies = engine.current && Composite.allBodies(engine.current.world);

            // Set custom render properties for each ball
            bodies?.forEach((body) => {
                if (body.label === 'Circle Body') {
                    //body.render.fillStyle = 'rgba(96,220,0,0.6)';
                    body.render.fillStyle = colorBall;
                    body.render.strokeWidth = 10
                    //body.render.strokeStyle = 'rgba(96,220,0,1)';
                    //body.render.strokeStyle = 'rgba(0,0,0,1)';
                    body.render.lineWidth = 1;
                }
            });
        });

        // Set initial velocities for each circle to simulate direction and speed
        Body.setVelocity(circles[0], { x: 2, y: -3 });
        Body.setVelocity(circles[1], { x: -2, y: 3 });
        Body.setVelocity(circles[2], { x: 3, y: 2 });
        Body.setVelocity(circles[3], { x: -3, y: -2 });
        Body.setVelocity(circles[4], { x: 0, y: 5 });
        Body.setVelocity(circles[5], { x: -4, y: -10 });
        Body.setVelocity(circles[5], { x: -4, y: -10 });
        Body.setVelocity(circles[5], { x: -3, y: -10 });




        // Add circles and boundaries to the world
        Composite.add(world, [
            ...circles,
            // walls
            Bodies.rectangle(window.innerWidth / 2, 0, window.innerWidth, 1, { isStatic: true, label: 'boundary', render:  {visible: false}}),
            Bodies.rectangle(window.innerWidth / 2, window.innerHeight, window.innerWidth, 1, { isStatic: true, label: 'boundary', render:  {visible: false} }),
            Bodies.rectangle(window.innerWidth, window.innerHeight / 2, 1, window.innerHeight, { isStatic: true, label: 'boundary', render:  {visible: false} }),
            Bodies.rectangle(0, window.innerHeight / 2, 1, window.innerHeight, { isStatic: true, label: 'boundary', render:  {visible: false} }),
        ]);

        // Create a new circle that will follow the mouse cursor
        cursorBall.current = Bodies.circle(0, 0, 30, {
            restitution: rest,
            render: {
                visible: false, // Set the cursorBall color

            },
        });
        World.add(world, cursorBall.current);


        // add mouse control
        const mouse = Mouse.create(render.current.canvas);
        const mouseConstraint = MouseConstraint.create(engine.current, {
            mouse: mouse,
            constraint: {
                stiffness: 0.2,
                render: {
                    visible: true,
                },
            },
        });
        World.add(world, mouseConstraint);

        // Update cursorBall position based on mouse move with velocity
        Events.on(render.current, 'beforeRender', () => {
            const mousePos = mouse.position;
            const cursorPos = cursorBall.current.position;
            const velocity = {
                x: mousePos.x - cursorPos.x,
                y: mousePos.y - cursorPos.y,
            };
            Body.setVelocity(cursorBall.current, velocity);
        });

        // Update canvas size and boundaries on window resize
        window.addEventListener('resize', updateCanvasSize);

        // Cleanup function
        return () => {
            window.removeEventListener('resize', updateCanvasSize);
            Render.stop(render.current!);
            Runner.stop(runner);
            Engine.clear(engine.current!);
            World.clear(world, false);
            render.current!.canvas.remove();
            render.current!.textures = {};
        };
    }, []);

    return <div id={'balls'} ref={scene} style={{  height: '100vh', position: 'absolute' }} />;
};
