import styles from './VetClients.module.css';
import { useEffect, useState } from 'react';
import { getVetAppointments } from '../../../../http/appointmentAPI';
import { VetAppointment } from '../../../../http/types';
import { toast } from 'react-toastify';

const VetClients = () => {
    const [appointments, setAppointments] = useState<VetAppointment[]>([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const data = await getVetAppointments();
                setAppointments(data);
            } catch {
                setError('Не удалось загрузить список клиентов');
                toast.error('Ошибка при загрузке клиентов');
            }
        };

        fetchAppointments();
    }, []);

    return (
        <div className={styles.container}>
            <div className={styles.heading}>
                <h1>Клиенты</h1>
                <div className={styles.line} />
            </div>

            {error && <p className={styles.error}>{error}</p>}

            {appointments.length === 0 ? (
                <p className={styles.empty}>Нет активных записей</p>
            ) : (
                <ul className={styles.list}>
                    {appointments.map((app) => (
                        <li key={app.id} className={styles.card}>
                            <div><strong>Дата:</strong> {new Date(app.appointmentDate).toLocaleString()}</div>
                            <div><strong>Питомец:</strong> {app.pet?.name} ({app.pet?.breed})</div>
                            <div><strong>Клиент:</strong> {app.client?.email}</div>
                            <div><strong>Услуга:</strong> {app.service?.serviceName}</div>
                            {app.description && (
                                <div><strong>Описание:</strong> {app.description}</div>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default VetClients;
