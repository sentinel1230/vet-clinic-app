import styles from './AdminHistoryManagement.module.css';
import { useEffect, useState } from 'react';
import { getAllAppointments } from '../../../../http/appointmentAPI';
import { VetAppointment } from '../../../../http/types';
import { toast } from 'react-toastify';

const AdminHistoryManagement = () => {
    const [appointments, setAppointments] = useState<VetAppointment[]>([]);
    const [error, setError] = useState('');

    useEffect(() => {
        getAllAppointments()
            .then(setAppointments)
            .catch(() => {
                toast.error('Ошибка загрузки записей');
                setError('Не удалось загрузить историю операций');
            });
    }, []);

    return (
        <div className={styles.content}>
            <div className={styles.heading}>
                <h1>История операций</h1>
                <div className={styles.line} />
            </div>

            {error && <p className={styles.error}>{error}</p>}

            {appointments.length === 0 ? (
                <p className={styles.empty}>Нет записей</p>
            ) : (
                <div className={styles.list}>
                    {appointments.map(app => (
                        <div key={app.id} className={styles.card}>
                            <div className={styles.cardTitle}>
                                {new Date(app.appointmentDate).toLocaleString('ru-RU', {
                                    day: '2-digit',
                                    month: '2-digit',
                                    year: 'numeric',
                                    hour: '2-digit',
                                    minute: '2-digit',
                                })}
                            </div>
                            <div className={styles.cardText}><strong>Клиент:</strong> {app.client.email}</div>
                            <div className={styles.cardText}><strong>Питомец:</strong> {app.pet.name} ({app.pet.breed})</div>
                            <div className={styles.cardText}><strong>Услуга:</strong> {app.service.serviceName}</div>
                            <div className={styles.cardText}><strong>ID ветеринара:</strong> {app.vetId}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AdminHistoryManagement;
