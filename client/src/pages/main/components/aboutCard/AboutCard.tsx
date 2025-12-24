import styles from './AboutCard.module.css';

interface AboutCardProps {
    title: string;
    description: string;
    image: string;
    reverse: boolean;
}

const AboutCard: React.FC<AboutCardProps> = ({ title, description, image, reverse }) => {
    return (
        <div className={`${styles.aboutCard} ${reverse ? styles.reverse : ''}`}>
            <div className={styles.imageContainer}>
                <img alt = '' src={image} className={styles.aboutImage} />
            </div>
            <div className={styles.textContainer}>
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
        </div>
    )
};

export default AboutCard