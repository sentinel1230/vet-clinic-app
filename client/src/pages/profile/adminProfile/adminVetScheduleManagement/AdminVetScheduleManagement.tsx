import styles from './AdminVetScheduleManagement.module.css';
import { useEffect, useState } from 'react';
import { getAllUsers } from '../../../../http/adminAPI';
import { getVetSchedule, updateFullSchedule } from '../../../../http/scheduleAPI';
import { CustomJwtPaylod, ScheduleEntry } from '../../../../http/types';
import { toast } from 'react-toastify';

const weekdays = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];

const defaultDay = (vetId: string, weekday: number): ScheduleEntry => ({
    vetId,
    weekday,
    startTime: '09:00',
    endTime: '19:00',
    isDayOff: false
});

const createWeekSchedule = (data: ScheduleEntry[], vetId: string): ScheduleEntry[] => {
    return Array.from({ length: 7 }, (_, i) => {
        const existing = data.find(d => d.weekday === i);
        return existing || defaultDay(vetId, i);
    });
};

const loadVetSchedule = async (
    vetId: string,
    setSchedule: (days: ScheduleEntry[]) => void
) => {
    try {
        const data = await getVetSchedule(vetId);
        const days = createWeekSchedule(data, vetId);
        setSchedule(days);
    } catch {
        toast.error('Ошибка загрузки расписания');
    }
};

const AdminVetScheduleManagement = () => {
    const [vets, setVets] = useState<CustomJwtPaylod[]>([]);
    const [selectedVet, setSelectedVet] = useState<CustomJwtPaylod | null>(null);
    const [schedule, setSchedule] = useState<ScheduleEntry[]>([]);

    useEffect(() => {
        getAllUsers()
            .then(data => setVets(data.filter(u => u.role === 'ROLE_VET')))
            .catch(() => toast.error('Ошибка загрузки пользователей'));
    }, []);

    useEffect(() => {
        if (selectedVet) {
            loadVetSchedule(selectedVet.id, setSchedule);
        }
    }, [selectedVet]);

    const handleChange = (
        index: number,
        key: keyof ScheduleEntry,
        value: string | boolean
    ) => {
        setSchedule(prev => {
            const updated = [...prev];
            updated[index] = {
                ...updated[index],
                [key]: value
            };
            return updated;
        });
    };

    const saveSchedule = () => {
        if (!selectedVet) return;
        updateFullSchedule(selectedVet.id, schedule as Partial<ScheduleEntry>[]) // Приведение типа
            .then(() => toast.success('Расписание обновлено'))
            .catch(() => toast.error('Ошибка при сохранении расписания'));
    };

    return (
        <div className={styles.content}>
            <div className={styles.heading}>
                <h1>Управление расписанием ветеринаров</h1>
                <div className={styles.line} />
            </div>

            <div className={styles.selector}>
                <label htmlFor="vet-select">Выберите ветеринара:</label>
                <select
                    id='vet-select'
                    onChange={e => {
                        const vet = vets.find(v => v.id === e.target.value);
                        setSelectedVet(vet || null);
                    }}>
                    <option value="">-- Выберите --</option>
                    {vets.map(v => (
                        <option key={v.id} value={v.id}>{v.email}</option>
                    ))}
                </select>
            </div>

            {selectedVet && (
                <div className={styles.schedule}>
                    {schedule.map((entry, index) => (
                        <div key={entry.weekday} className={styles.day}>
                            <strong>{weekdays[entry.weekday]}</strong>
                            <label>
                                Выходной: {''}
                                <input
                                    type="checkbox"
                                    checked={entry.isDayOff}
                                    onChange={e => handleChange(index, 'isDayOff', e.target.checked)}
                                />
                            </label>
                            {!entry.isDayOff && (
                                <>
                                    <label>
                                        Начало: {''}
                                        <input
                                            type="time"
                                            value={entry.startTime}
                                            onChange={e => handleChange(index, 'startTime', e.target.value)}
                                        />
                                    </label>
                                    <label>
                                        Конец: {''}
                                        <input
                                            type="time"
                                            value={entry.endTime}
                                            onChange={e => handleChange(index, 'endTime', e.target.value)}
                                        />
                                    </label>
                                </>
                            )}
                        </div>
                    ))}
                    <button className={styles.saveButton} onClick={saveSchedule}>Сохранить</button>
                </div>
            )}
        </div>
    );
};

export default AdminVetScheduleManagement;
