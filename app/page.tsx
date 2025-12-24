"use client"
import { gsap } from 'gsap';
import styles from "./page.module.scss";
import { AnimacionLottie1 } from "@portfolio/components/AnimacionLottie1";
import { useLayoutEffect, useRef } from "react";
import { Button } from '@portfolio/components/Button/button';
import { useTheme } from '@portfolio/hooks/useTheme';

export default function Home() {
  const elContenedor = useRef(null);
const { theme, toggleTheme } = useTheme()
  useLayoutEffect(() => {
        let ctx = gsap.context(() => {            
            // 1. ANIMACIÓN DE ENTRADA PARA EL TÍTULO PRINCIPAL (mi-texto)
            gsap.from(".mi-texto", {
                // Propiedades de inicio (Desde dónde viene)
                y: 50,          // Comienza 50px por debajo
                opacity: 0,     // Invisible
                duration: 1.0,   // Duración de la animación
                ease: "power3.out" // Curva de animación
            });

            // 2. ANIMACIÓN DE ENTRADA PARA EL SUBTÍTULO
            // Aplicamos un retraso (delay) para que aparezca después del título.
            gsap.from(`.${styles.subtitle}`, {
                y: 50,
                opacity: 0,
                duration: 1.0,
                delay: 0.3, // Empieza después de que el título haya empezado
                ease: "power3.out"
            });
            
            // 3. ANIMACIÓN PARA LA SECCIÓN DE LOTTIE
            gsap.from(`.${styles.text}`, {
                opacity: 0,
                y: 50, // Que entre desde la derecha
                duration: 1.0,
                delay: 0.5, 
                ease: "power3.out"
            });


        }, elContenedor); 

        // 4. Limpieza (Cleanup)
        return () => {
            ctx.revert();
            // Ya no hay SplitType para limpiar
        };

    }, []); // Se ejecuta solo al montar el componente

  return (
    <div className={styles.page}>
      <div className={styles.textContainer}  ref={elContenedor}>
        <div className={styles.titleContainer} >
          <h1 className={`${styles.title} mi-texto`} >
            Hola, soy Ro!
          </h1>
            <button onClick={toggleTheme} data-cursor="pointer">
      Tema actual: {theme}
    </button>
          <h2 className={styles.subtitle}>UX/UI Designer <span>&</span> Developer</h2>
        </div>
        <p className={styles.text}>
          Diseño y desarrollo productos digitales centrados en las personas. Combino UX/UI con desarrollo frontend para crear interfaces claras, accesibles y funcionales, cuidando tanto la experiencia como el detalle visual.
        </p>
        
        <Button onClick={()=>{console.log('boton')}}>Trabajemos juntos</Button>
      </div>
      <div className={styles.animaciones}  >
        <div className={styles.posicion2}>
          <AnimacionLottie1 />
        </div>
      </div>
{/* <div className={styles.dotMouse}><div className={styles.dot}/></div> */}
    </div>
  );
}
