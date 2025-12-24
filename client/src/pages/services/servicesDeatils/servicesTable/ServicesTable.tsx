import React from 'react';
import styles from './ServicesTable.module.css';

interface IServiceProps {
    name: string;
    cost: string;
    duration: string;
}

const ServicesTable: React.FC<IServiceProps> = ({ name, cost, duration }) => {

    return (
        <tr className={styles.row}>
            <td className={styles.cellName}>{name}</td>
            <td className={styles.cellCost}>{cost}</td>
            <td className={styles.cellDuration}>{duration}</td>
        </tr>
    );
};

export default ServicesTable;
