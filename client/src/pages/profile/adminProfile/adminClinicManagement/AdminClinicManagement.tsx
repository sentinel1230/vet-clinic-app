import styles from './AdminClinicManagement.module.css';
import { AxiosError } from 'axios';
import { useEffect, useState } from 'react';
import {
    createClinic,
    getAllClinics,
    updateClinic,
    deleteClinic
} from '../../../../http/clinicAPI';
import { Clinic } from '../../../../http/types';
import { toast } from 'react-toastify';
import ClinicComponent from '../components/clinic/ClinicComponent';

const AdminClinicManagement = () => {
    const [formData, setFormData] = useState<Partial<Clinic>>({
        name: '',
        location: '',
        info: '',
        phone: '',
        workingHours: ''
    });

    const [clinicData, setClinicData] = useState<Clinic[]>([]);
    const [selectedClinic, setSelectedClinic] = useState<Clinic | null>(null);

    useEffect(() => {
        getAllClinics()
            .then((data) => setClinicData(data))
            .catch(() => console.log('Ошибка загрузки данных'));
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const newClinic = await createClinic(formData);
            toast.success(`Клиника "${newClinic.name}" добавлена!`);
            setClinicData((prev) => [...prev, newClinic]);
            setFormData({
                name: '',
                location: '',
                info: '',
                phone: '',
                workingHours: ''
            });
        }
        catch (error: unknown) {
            if (error instanceof AxiosError) {
                const message = error.response?.data?.message || error.message;
                toast.error(`Ошибка: ${message}`);
            } else if (error instanceof Error) {
                toast.error(`Ошибка: ${error.message}`);
            } else {
                toast.error('Произошла непредвиденная ошибка');
            }
        }
    };

    const handleClinicClick = (clinic: Clinic) => {
        setSelectedClinic(clinic);
    };

    const closeModal = () => setSelectedClinic(null);

    const handleClinicUpdate = async () => {
        if (!selectedClinic) return;
        try {
            const updated = await updateClinic(selectedClinic.id, selectedClinic);
            toast.success('Клиника обновлена');
            setClinicData((prev) =>
                prev.map((c) => (c.id === updated.id ? updated : c))
            );
            closeModal();
        } catch {
            toast.error('Ошибка при обновлении');
        }
    };

    const handleClinicDelete = async () => {
        if (!selectedClinic) return;
        try {
            await deleteClinic(selectedClinic.id);
            toast.success('Клиника удалена');
            setClinicData((prev) =>
                prev.filter((c) => c.id !== selectedClinic.id)
            );
            closeModal();
        } catch {
            toast.error('Ошибка при удалении');
        }
    };

    return (
        <div className={styles.content}>
            <div className={styles.heading}>
                <h1>Клиники</h1>
                <div className={styles.line} />
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label htmlFor="name">Название клиники</label>
                    <input id="name" name="name" value={formData.name} onChange={handleChange} required />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="location">Адрес</label>
                    <input id="location" name="location" value={formData.location} onChange={handleChange} required />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="phone">Телефон</label>
                    <input id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="workingHours">Рабочие часы</label>
                    <input id="workingHours" name="workingHours" value={formData.workingHours} onChange={handleChange} />
                </div>
                <div className={styles.formGroup} style={{ gridColumn: '1 / 3' }}>
                    <label htmlFor="info">Общая информация</label>
                    <textarea id="info" name="info" value={formData.info} onChange={handleChange} />
                </div>
                <div className={styles.buttonContainer}>
                    <button type="submit">Добавить</button>
                </div>
            </form>

            <div className={styles.cardContainer}>
                {clinicData.map((clinic) => (
                    <ClinicComponent key={clinic.id} {...clinic} onClick={() => handleClinicClick(clinic)} />
                ))}
            </div>

            {selectedClinic && (
                <div className={styles.modal}>
                    <div className={styles.modalContent}>
                        <h2>Редактировать клинику</h2>
                        <input
                            value={selectedClinic.name}
                            onChange={(e) => setSelectedClinic({ ...selectedClinic, name: e.target.value })}
                        />
                        <input
                            value={selectedClinic.location}
                            onChange={(e) => setSelectedClinic({ ...selectedClinic, location: e.target.value })}
                        />
                        <input
                            value={selectedClinic.phone}
                            onChange={(e) => setSelectedClinic({ ...selectedClinic, phone: e.target.value })}
                        />
                        <input
                            value={selectedClinic.workingHours}
                            onChange={(e) => setSelectedClinic({ ...selectedClinic, workingHours: e.target.value })}
                        />
                        <textarea
                            value={selectedClinic.info}
                            onChange={(e) => setSelectedClinic({ ...selectedClinic, info: e.target.value })}
                        />
                        <div className={styles.modalActions}>
                            <button onClick={handleClinicUpdate}>Сохранить</button>
                            <button onClick={handleClinicDelete}>Удалить</button>
                            <button onClick={closeModal}>Отмена</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminClinicManagement;
