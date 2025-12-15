import { ButtonProps } from "./button.props";
import styles from './button.module.scss';

export const Button = ({children, onClick}:ButtonProps) =>{
    return(
        <div className={styles.container} data-cursor="pointer">
        <button onClick={onClick} className={styles.button} >
            {children}
        </button>
        </div>
    )
}