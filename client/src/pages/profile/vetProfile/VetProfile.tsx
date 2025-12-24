import { AxiosError } from 'axios';
import { toast } from 'react-toastify';
import { useEffect, useState } from 'react';
import { observer } from 'mobx-react-lite';
import { setVetData, getAllVetResumes } from '../../../http/vetAPI';
import { getAllServicesTypes } from '../../../http/serviceAPI';
import { ServiceType, VetResume } from '../../../http/types';
import styles from './VetProfile.module.css';
import ResumeCard from './components/resumeCard/ResumeCard';

const VetProfile = observer(() => {
    const [workExperience, setWorkExperience] = useState<number>(0);
    const [resume, setResume] = useState('');
    const [servicesTypeId, setServicesTypeId] = useState('');
    const [servicesTypes, setServicesTypes] = useState<ServiceType[]>([]);
    const [vetResumes, setVetResumes] = useState<VetResume[]>([]);

    useEffect(() => {
        getAllServicesTypes()
            .then(setServicesTypes)
            .catch(() => alert('Ошибка загрузки специальностей'));
    }, []);

    const fetchVetResumes = async () => {
        try {
            const data = await getAllVetResumes();
            setVetResumes(data);
        } catch {
            alert('Ошибка загрузки резюме');
        }
    };

    useEffect(() => {
        fetchVetResumes();
    }, []);

    const sendResume = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await setVetData(servicesTypeId, workExperience, resume);
            alert('Резюме отправлено!');
            setResume('');
            setWorkExperience(0);
            setServicesTypeId('');
            fetchVetResumes();
        } catch (error: unknown) {
            if (error instanceof AxiosError) {
                console.error("Ошибка при отправке резюме", error);
                const message = error.response?.data?.message || "Ошибка при отправке резюме";
                toast.error(message);
            } else if (error instanceof Error) {
                console.error("Ошибка при отправке резюме", error);
                toast.error(error.message || "Ошибка при отправке резюме");
            } else {
                console.error("Неизвестная шибка при отправке резюмеа", error);
                toast.error("Ошибка при отправке резюме");
            }
        }
    };

    return (
        <div className={styles.content}>
            <div className={styles.heading}>
                <h1>Мои специальности</h1>
                <div className={styles.line} />
            </div>

            <form className={styles.form} onSubmit={sendResume}>
                <div className={styles.formGroup}>
                    <label htmlFor="servicesTypeId">Выберите специальность:</label>
                    <select
                        id="servicesTypeId"
                        value={servicesTypeId}
                        onChange={e => setServicesTypeId(e.target.value)}
                        required
                    >
                        <option value="">-- Выберите специальность --</option>
                        {servicesTypes.map(type => (
                            <option key={type.id} value={type.id}>
                                {type.servicesTypeName}
                            </option>
                        ))}
                    </select>
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="workExperience">Опыт работы (лет):</label>
                    <input
                        id="workExperience"
                        type="number"
                        value={workExperience}
                        onChange={e => setWorkExperience(Number(e.target.value))}
                        min={0}
                        required
                    />
                </div>
                <div className={styles.formGroup} style={{ gridColumn: '1 / 3' }}>
                    <label htmlFor="resume">Резюме:</label>
                    <textarea
                        id="resume"
                        value={resume}
                        onChange={e => setResume(e.target.value)}
                        required
                    />
                </div>
                <div className={styles.buttonContainer}>
                    <button type="submit">Отправить</button>
                </div>
            </form>

            <div className={styles.resumeList}>
                {vetResumes.length === 0 ? (
                    <p style={{ marginTop: '1rem' }}>У вас пока нет резюме.</p>
                ) : (
                    vetResumes.map((r) => (
                        <ResumeCard
                            key={r.servicesTypeId}
                            servicesTypeName={r.servicesTypeName}
                            servicesTypeDescription={r.servicesTypeDescription}
                            workExperience={r.workExperience}
                            resume={r.resume}
                        />
                    ))
                )}
            </div>
        </div>
    );
});

export default VetProfile;
