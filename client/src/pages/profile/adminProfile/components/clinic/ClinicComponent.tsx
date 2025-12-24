import styles from './ClinicComponent.module.css';
import React from 'react';
import { Clinic } from '../../../../../http/types';

interface ClinicComponentProps extends Clinic {
    onClick: () => void;
}

const ClinicComponent: React.FC<ClinicComponentProps> = ({ image, location, onClick }) => {
    console.log("Изображение клиники:", image);
    return (
        <button className={styles.card} onClick={onClick}>
            <button
                className={styles.card}
                onClick={onClick}
                style={{
                    backgroundImage: `url(${image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            />
            <div className={styles.overlay}>
                <p className={styles.location}>{location}</p>
            </div>
        </button>
    );
};

export default ClinicComponent;
