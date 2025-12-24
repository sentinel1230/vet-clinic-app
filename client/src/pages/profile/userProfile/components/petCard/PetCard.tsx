import styles from './PetCard.module.css';
import { Pet } from '../../../../../http/types';

interface Props extends Pet {
    onClick: () => void;
}

const PetCard = ({ name, type, breed, age, weight, commonInfo, onClick }: Props) => {
    return (
        <button className={styles.card} onClick={onClick}>
            <h3>{name}</h3>
            <p><strong>Вид:</strong> {type}</p>
            {breed && <p><strong>Порода:</strong> {breed}</p>}
            {age !== undefined && <p><strong>Возраст:</strong> {age} лет</p>}
            {weight !== undefined && <p><strong>Вес:</strong> {weight} кг</p>}
            {commonInfo && <p><strong>Доп. информация:</strong> {commonInfo}</p>}
        </button>
    );
};

export default PetCard;
