import styles from './LocationCard.module.css';

interface LocationCardProps {
    image: string;
}

const LocationCard: React.FC<LocationCardProps> = ({ image }) => {

    return (
        <div className={styles.locationCard}>
            <img alt = '' src={image} className={styles.locationImage} />
        </div>
    )
};

export default LocationCard;
