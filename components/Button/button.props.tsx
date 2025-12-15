import { ReactElement } from "react";

export interface ButtonProps{
    children: ReactElement | string;
    onClick: ()=>void;
}