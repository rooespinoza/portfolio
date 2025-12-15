"use client";
import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import styles from './customCursor.module.scss';

export const CustomCursor: React.FC = () => {

    const cursorRef = useRef<HTMLDivElement | null>(null);
    const innerCursorRef = useRef<HTMLDivElement | null>(null);

    useLayoutEffect(() => {
        const cursorElement = cursorRef.current;
        const innerCursorElement = innerCursorRef.current; // Para doble cursor

        if (!cursorElement) return;

        // 1. Ocultar el cursor original del sistema operativo
        // (Esto se hace mejor con CSS en el body, pero lo hacemos aquí para el demo)
        document.body.style.cursor = 'none';

        // 2. FUNCIÓN DE SEGUIMIENTO DEL MOUSE
        const moverCursor = (e: MouseEvent) => {
            // GSAP anima el elemento a la posición del mouse (e.clientX, e.clientY)
            gsap.to(cursorElement, {
                x: e.clientX,
                y: e.clientY,
                duration: 0, // Tiempo que tarda el cursor en "alcanzar" (efecto de arrastre)
                ease: "power2.out", // Curva de animación suave
            });
            gsap.to(innerCursorElement, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.5, // Este cursor sigue casi instantáneamente
            });
        };

        // 4. AÑADIR EL ESCUCHADOR DE EVENTOS
        window.addEventListener('mousemove', moverCursor);

        // 5. LIMPIEZA
        return () => {
            window.removeEventListener('mousemove', moverCursor);
            document.body.style.cursor = 'auto'; // Restaurar el cursor
        };

    }, []);

    useEffect(() => {
        const cursor = innerCursorRef.current;
        if (!cursor) return;

        const handleEnter = (event: Event): void => {
            const target = event.target;

            if (!(target instanceof HTMLElement)) return;

            const interactiveEl = target.closest<HTMLElement>("[data-cursor]");
            if (!interactiveEl) return;

            const cursorType = interactiveEl.dataset.cursor;

            gsap.killTweensOf(cursor);

            if (cursorType === "pointer") {
                gsap.to(cursor, {
                    width: 80,
                    height: 80,
                    backgroundColor: "rgba(255, 61, 129, 0.2)",
                    duration: 0.3,
                    ease: "power3.out"
                });
            }

        };

        const handleLeave = (): void => {
            gsap.to(cursor, {
                width: 30,
                height: 30,
                backgroundColor: "transparent",
                border: 1,
                borderColor: "#FF3D81",
                borderStyle: "solid",
                duration: 0.3,
                ease: "power3.out"
            });
        };

        const interactiveElements =
            document.querySelectorAll<HTMLElement>("[data-cursor]");

        interactiveElements.forEach((el) => {
            el.addEventListener("mouseenter", handleEnter);
            el.addEventListener("mouseleave", handleLeave);
        });

        return () => {
            interactiveElements.forEach((el) => {
                el.removeEventListener("mouseenter", handleEnter);
                el.removeEventListener("mouseleave", handleLeave);
            });
        };
    }, []);

    return (
        <>
            <div ref={cursorRef} className={styles.dot} />
            <div ref={innerCursorRef} className={styles.innerCursorRef}></div>
        </>
    );
}

export default CustomCursor;