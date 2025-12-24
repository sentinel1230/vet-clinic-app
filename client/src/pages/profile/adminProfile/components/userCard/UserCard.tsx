import { FC, useEffect, useState } from 'react';
import { CustomJwtPaylod, Clinic } from '../../../../../http/types';
import styles from './UserCard.module.css';
import { ROLE_ADMIN, ROLE_USER, ROLE_VET } from '../../../../../utils/consts';
import { assignUserToClinic } from '../../../../../http/adminAPI';
import { getAllClinics } from '../../../../../http/clinicAPI';
import { toast } from 'react-toastify';

interface UserCardProps {
    user: CustomJwtPaylod & { clinicId?: string };
    onRoleChange: (id: string, role: string) => void;
    onDelete: (id: string) => void;
}

const UserCard: FC<UserCardProps> = ({ user, onRoleChange, onDelete }) => {
    const [clinics, setClinics] = useState<Clinic[]>([]);
    const [assignedClinicId, setAssignedClinicId] = useState<string>(user.clinicId || '');

    useEffect(() => {
        const fetchClinics = async () => {
            try {
                const data = await getAllClinics();
                setClinics(data);
            } catch (error) {
                console.error("Ошибка при загрузке клиник", error);
            }
        };

        fetchClinics();
    }, []);

    useEffect(() => {
        setAssignedClinicId(user.clinicId || '');
    }, [user.clinicId]);

    const handleAssignClinic = async (clinicId: string) => {
        try {
            await assignUserToClinic(user.id, clinicId);
            setAssignedClinicId(clinicId);
            toast.success("Пользователь назначен в клинику");
        } catch (error) {
            console.error("Ошибка при назначении в клинику", error);
            toast.error("Не удалось назначить пользователя в клинику");
        }
    };

    console.log(user);

    return (
        <div className={styles.card}>
            <img
                alt = '' src={`${import.meta.env.VITE_REACT_APP_API_URL}/static/uploads/${user.profileImage}`}
                className={styles.avatar}
            />

            <div className={styles.info}>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Роль:</strong> {user.role}</p>

                <select
                    value={user.role}
                    onChange={(e) => onRoleChange(user.id, e.target.value)}
                    className={styles.select}
                >
                    <option value={ROLE_USER}>USER</option>
                    <option value={ROLE_VET}>VET</option>
                    <option value={ROLE_ADMIN}>ADMIN</option>
                </select>

                {user.role !== ROLE_USER && (
                    <div className={styles.clinicAssign}>
                        <label htmlFor='Клиника'>Клиника</label>
                        <select
                            value={assignedClinicId}
                            onChange={(e) => handleAssignClinic(e.target.value)}
                            className={styles.select}
                        >
                            <option value="">Без клиники</option>
                            {clinics.map((clinic) => (
                                <option key={clinic.id} value={clinic.id}>
                                    {clinic.name}
                                </option>
                            ))}
                        </select>
                    </div>
                )}

                <button onClick={() => onDelete(user.id)} className={styles.delete}>
                    Удалить
                </button>
            </div>
        </div>
    );
};

export default UserCard;
