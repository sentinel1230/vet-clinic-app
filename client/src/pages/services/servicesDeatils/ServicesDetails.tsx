import styles from './ServicesDetails.module.css';
import { getServicesByTypeId } from '../../../http/serviceAPI';
import { useState, useEffect } from 'react';
import { Service, ServiceType } from '../../../http/types';
import { useParams } from 'react-router-dom';
import Spinner from '../../../components/spinner/Spinner';
import ServicesTable from './servicesTable/ServicesTable';

const ServicesDetails = () => {
    const { id } = useParams<{ id: string }>();
    const [services, setServices] = useState<Service[]>([]);
    const [serviceType, setServiceType] = useState<ServiceType | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        if (!id) return;

        setLoading(true);
        getServicesByTypeId(id)
            .then((data) => {
                console.log("Ответ API:", data)
                setServices(data.services);
                setServiceType(data.serviceType);
                setLoading(false);
            })
            .catch(() => {
                setError('Ошибка загрузки данных');
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div className='spinnerContainer'>
                <Spinner />
            </div>
        );
    }

    if (error) return <div>{error}</div>;
    if (!services) return <div>Услуга не найдена</div>;

    return (
        <div className={styles.content}>
            <div className={styles.titleContainer}>
                <h1>{serviceType?.servicesTypeName}</h1>
                <div className={styles.line} />
            </div>
            <div className={styles.descriptionImageContainer}>
                <img alt='' src={serviceType?.servicesTypeImage} />
                <div className={styles.descriptionContainer}>
                    {serviceType?.servicesTypeDescription}
                </div>
            </div>
            <div className={styles.tableContainer}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Наименование услуги</th>
                            <th>Стоимость в BYN</th>
                            <th>Длительность</th>
                        </tr>
                    </thead>
                    <tbody>
                        {services.map(data => (
                            <ServicesTable
                                key={data.serviceName}
                                name={data.serviceName}
                                cost={data.serviceCost}
                                duration={data.serviceDuration}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ServicesDetails;
