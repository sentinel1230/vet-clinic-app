import { useNavigate } from "react-router-dom";
import styles from "./ServiceCard.module.css";
import React from "react";

interface ServiceCardProps {
    id: string;
    title: string;
    image?: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ id, title, image }) => {

    const navigate = useNavigate();

    return (
        <button className={styles.content} onClick={() => { navigate(`/services/type/${id}`) }}>
            <img alt = '' src={image} className={styles.backgroundImage} />
            <div className={styles.titleContainer}>
                <h2>{title}</h2>
            </div>
        </button>
    )
}

export default ServiceCard;