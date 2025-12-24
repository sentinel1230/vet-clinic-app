import styles from './ResumeCard.module.css';

interface ResumeCardProps {
    servicesTypeName: string;
    servicesTypeDescription: string;
    workExperience: number;
    resume: string;
}

const ResumeCard = ({ servicesTypeName, servicesTypeDescription, workExperience, resume }: ResumeCardProps) => {
    return (
        <div className={styles.card}>
            <h3 className={styles.title}>{servicesTypeName}</h3>
            <p className={styles.description}>{servicesTypeDescription}</p>
            <div className={styles.info}>
                <span><strong>Опыт работы:</strong> {workExperience} лет</span>
            </div>
            <div className={styles.resumeBlock}>
                <strong>Резюме:</strong>
                <p>{resume}</p>
            </div>
        </div>
    );
};

export default ResumeCard;
