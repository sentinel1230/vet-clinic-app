import styles from './Spinner.module.css';
import spinner from '../../assets/logos/spinner.svg';

const Spinner = () => {
    return (
        <div className={styles.spinnerContainer}>
            <img src={spinner} alt="Загрузка" className={styles.spinner} />
            <div className={styles.textContainer}>
                <p className={styles.text}>Загрузка...</p>
            </div>
        </div>
    );
};

export default Spinner;
