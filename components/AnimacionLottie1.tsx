"use client"
import * as animationData from "./../public/animaciones/animacion-lottie1.json";
import { useLottie } from "lottie-react";

export const AnimacionLottie1 = () => {

    const lottieData = { ...animationData };

    const defaultOptions = {
        animationData: lottieData,
        loop: true,
    };

    const { View } = useLottie(defaultOptions);


    return (
        <>
            <div className="">
                <div className="w-full">{View}</div>
            </div>
        </>
    )
}

export default AnimacionLottie1;