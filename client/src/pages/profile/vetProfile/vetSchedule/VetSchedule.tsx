import styles from './VetSchedule.module.css';
import { useEffect, useState } from 'react';
import { getMySchedule } from '../../../../http/scheduleAPI';
import { ScheduleEntry } from '../../../../http/types';
import { toast } from 'react-toastify';

const weekdays = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];

const VetSchedule = () => {
    const [schedule, setSchedule] = useState<ScheduleEntry[]>([]);
    const [error, setError] = useState('');

    useEffect(() => {
        getMySchedule()
            .then(setSchedule)
            .catch(() => {
                toast.error('Ошибка загрузки расписания');
                setError('Не удалось загрузить расписание');
            });
    }, []);

    return (
        <div className={styles.container}>
            <div className={styles.heading}>
                <h1>Моё расписание</h1>
                <div className={styles.line} />
            </div>

            {error && <p className={styles.error}>{error}</p>}

            <div className={styles.schedule}>
                {schedule.map((entry) => (
                    <div key={entry.weekday} className={styles.day}>
                        <strong>{weekdays[entry.weekday]}</strong>
                        {entry.isDayOff ? (
                            <p className={styles.dayOff}>Выходной</p>
                        ) : (
                            <p>{entry.startTime.slice(0, 5)} — {entry.endTime.slice(0, 5)}</p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VetSchedule;
