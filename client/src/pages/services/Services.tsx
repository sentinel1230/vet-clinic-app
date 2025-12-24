import ServiceCard from './components/serviceCard/ServiceCard';
import styles from './Services.module.css';
import { getAllServicesTypes } from '../../http/serviceAPI';
import { useEffect, useState } from 'react';
import { ServiceType } from '../../http/types';

const Services = () => {
    const [servicesTypes, setServicesTypes] = useState<ServiceType[]>([]);
    const [error, setError] = useState<string>();

    useEffect(() => {
        getAllServicesTypes()
            .then((servicesTypesData) => {
                console.log("Ответ от API Service: ", servicesTypesData);
                setServicesTypes(servicesTypesData);
            })
            .catch(() => {
                setError('Ошибка загрузки данных');
            });
    }, []);

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div className={styles.content}>
            <div className={styles.titleContainer}>
                <h1>Услуги и цены</h1>
                <div className={styles.line} />
            </div>
            <div className={styles.cardContainer}>
                {servicesTypes.map(type => {
                    return (
                        <ServiceCard
                            key={type.id}
                            id={type.id}
                            title={type.servicesTypeName}
                            image={type.servicesTypeImage}
                        />
                    );
                })}
            </div>
        </div>
    )
};

export default Services;