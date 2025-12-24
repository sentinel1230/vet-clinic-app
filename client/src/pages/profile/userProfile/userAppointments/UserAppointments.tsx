import styles from './UserAppointments.module.css';
import { useEffect, useState } from 'react';

import { getAllPets } from '../../../../http/petAPI';
import { getAllServicesTypes, getServicesByTypeId } from '../../../../http/serviceAPI';
import { getVetsByServiceType } from '../../../../http/vetAPI';
import {
    getAvailableSlots,
    createAppointment,
    getUserAppointments,
    deleteUserAppointment
} from '../../../../http/appointmentAPI';
import { toast } from 'react-toastify';

import { Pet, ServiceType, Service, VetResume, Appointment } from '../../../../http/types';

const UserAppointments = () => {
    const [pets, setPets] = useState<Pet[]>([]);
    const [selectedPetId, setSelectedPetId] = useState<string>('');

    const [serviceTypes, setServiceTypes] = useState<ServiceType[]>([]);
    const [selectedServiceTypeId, setSelectedServiceTypeId] = useState<string>('');

    const [services, setServices] = useState<Service[]>([]);
    const [selectedServiceId, setSelectedServiceId] = useState<string>('');

    const [vets, setVets] = useState<VetResume[]>([]);
    const [selectedVetId, setSelectedVetId] = useState<string>('');

    const [selectedDate, setSelectedDate] = useState<string>('');
    const [availableSlots, setAvailableSlots] = useState<string[]>([]);
    const [selectedTime, setSelectedTime] = useState<string>('');

    const [description, setDescription] = useState<string>('');

    const [userAppointments, setUserAppointments] = useState<Appointment[]>([]);

    const [error, setError] = useState('');

    useEffect(() => {
        const fetchPets = async () => {
            try {
                const data = await getAllPets();
                setPets(data);
                if (data.length > 0) setSelectedPetId(data[0].id);
            } catch {
                setError('Не удалось загрузить питомцев');
            }
        };

        fetchPets();
    }, []);

    useEffect(() => {
        const fetchServiceTypes = async () => {
            try {
                const data = await getAllServicesTypes();
                setServiceTypes(data);
            } catch {
                setError('Ошибка загрузки разделов медицины');
            }
        };

        fetchServiceTypes();
    }, []);

    useEffect(() => {
        if (!selectedServiceTypeId) return;

        const fetchServices = async () => {
            try {
                const result = await getServicesByTypeId(selectedServiceTypeId);
                setServices(result.services);
                if (result.services.length > 0) setSelectedServiceId(result.services[0].id);
            } catch {
                setError('Ошибка загрузки услуг');
            }
        };

        fetchServices();
    }, [selectedServiceTypeId]);

    useEffect(() => {
        if (!selectedServiceTypeId) return;

        const fetchVets = async () => {
            try {
                const vetData = await getVetsByServiceType(selectedServiceTypeId);
                setVets(vetData);
                if (vetData.length > 0) setSelectedVetId(vetData[0].vetId);
            } catch {
                setError('Ошибка загрузки врачей');
            }
        };

        fetchVets();
    }, [selectedServiceTypeId]);

    useEffect(() => {
        if (!selectedVetId || !selectedDate) return;

        const fetchSlots = async () => {
            try {
                const slots = await getAvailableSlots(selectedVetId, selectedDate);
                setAvailableSlots(slots);
                setSelectedTime(slots[0] || '');
            } catch {
                setError('Не удалось загрузить свободные слоты');
            }
        };

        fetchSlots();
    }, [selectedVetId, selectedDate]);

    const fetchAppointments = async () => {
        try {
            const data = await getUserAppointments();
            setUserAppointments(data);
        } catch {
            setError('Не удалось загрузить записи');
        }
    };

    useEffect(() => {
        fetchAppointments();
    }, []);

    const handleCreateAppointment = async () => {
        try {
            await createAppointment({
                petId: selectedPetId,
                serviceTypeId: selectedServiceTypeId,
                serviceId: selectedServiceId,
                vetId: selectedVetId,
                appointmentDate: selectedDate,
                appointmentTime: selectedTime,
                description
            });

            toast.success('Вы успешно записались на приём!');
            await fetchAppointments(); // обновить список записей
        } catch {
            toast.error('Ошибка при записи на приём');
        }
    };

    const handleDeleteAppointment = async (id: string) => {
        try {
            await deleteUserAppointment(id);
            toast.success('Запись удалена');
            await fetchAppointments(); // обновить список записей
        } catch {
            toast.error('Ошибка при удалении записи');
        }
    };

    return (
        <div className={styles.content}>
            <div className={styles.heading}>
                <h1>Мои записи</h1>
                <div className={styles.line} />
            </div>

            {error && <p className={styles.error}>{error}</p>}

            {pets.length > 0 && (
                <div className={styles.section}>
                    <label htmlFor='Питомец'>Питомец:</label>
                    <select value={selectedPetId} onChange={(e) => setSelectedPetId(e.target.value)}>
                        {pets.map(pet => (
                            <option key={pet.id} value={pet.id}>
                                {pet.name} — {pet.breed}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {serviceTypes.length > 0 && (
                <div className={styles.section}>
                    <label htmlFor='Раздел медицины'>Раздел медицины:</label>
                    <select value={selectedServiceTypeId} onChange={(e) => setSelectedServiceTypeId(e.target.value)}>
                        <option value="">Выберите направление</option>
                        {serviceTypes.map(type => (
                            <option key={type.id} value={type.id}>
                                {type.servicesTypeName}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {services.length > 0 && (
                <div className={styles.section}>
                    <label htmlFor='Услуга'>Услуга:</label>
                    <select value={selectedServiceId} onChange={(e) => setSelectedServiceId(e.target.value)}>
                        {services.map(service => (
                            <option key={service.id} value={service.id}>
                                {service.serviceName} — {service.serviceCost}₽ / {service.serviceDuration}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {vets.length > 0 && (
                <div className={styles.section}>
                    <label htmlFor='Врач'>Врач:</label>
                    <select value={selectedVetId} onChange={(e) => setSelectedVetId(e.target.value)}>
                        {vets.map(vet => (
                            <option key={vet.vetId} value={vet.vetId}>
                                {vet.email || `Врач ID: ${vet.vetId}`} — стаж: {vet.workExperience} лет
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {selectedVetId && (
                <div className={styles.section}>
                    <label htmlFor='Дата визита'>Дата визита:</label>
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                    />
                </div>
            )}

            {availableSlots.length > 0 && (
                <div className={styles.section}>
                    <label htmlFor='Свободное время'>Свободное время:</label>
                    <select value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)}>
                        {availableSlots.map(time => (
                            <option key={time} value={time}>
                                {time}
                            </option>
                        ))}
                    </select>
                </div>
            )}

            {selectedDate && (
                <div className={styles.section}>
                    <label htmlFor='Описание визита'>Описание визита:</label>
                    <textarea
                        placeholder="Уточните симптомы или пожелания"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={3}
                    />
                </div>
            )}

            {selectedDate && availableSlots.length === 0 && (
                <p>Нет свободных слотов на выбранную дату</p>
            )}

            {selectedDate && selectedTime && availableSlots.length > 0 && (
                <div className={styles.section}>
                    <button onClick={handleCreateAppointment} className={styles.button}>
                        Записаться
                    </button>
                </div>
            )}

            {userAppointments.length > 0 && (
                <div className={styles.section}>
                    <ul className={styles.appointmentList}>
                        {userAppointments.map(app => (
                            <li key={app.id} className={styles.appointmentItem}>
                                {new Date(app.appointmentDate).toLocaleDateString()} в{' '}
                                {new Date(app.appointmentDate).toLocaleTimeString([], {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}
                                <br />
                                {app.description && <div> {app.description}</div>}
                                <button
                                    className={styles.deleteButton}
                                    onClick={() => handleDeleteAppointment(app.id)}
                                >
                                    Удалить
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default UserAppointments;
