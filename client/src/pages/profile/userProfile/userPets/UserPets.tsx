import { AxiosError } from 'axios';
import { useEffect, useState } from 'react';
import styles from './UserPets.module.css';
import {
    createPet,
    getAllPets,
    updatePet,
    deletePet
} from '../../../../http/petAPI';
import { Pet } from '../../../../http/types';
import { toast } from 'react-toastify';
import PetCard from '../components/petCard/PetCard';

const UserPets = () => {
    const [pets, setPets] = useState<Pet[]>([]);
    const [formData, setFormData] = useState<Partial<Pet>>({
        name: '',
        type: '',
        breed: '',
        age: 0,
        weight: 0,
        commonInfo: ''
    });
    const [selectedPet, setSelectedPet] = useState<Pet | null>(null);

    useEffect(() => {
        getAllPets()
            .then(setPets)
            .catch(() => toast.error('Ошибка при загрузке питомцев'));
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const newPet = await createPet(formData);
            setPets(prev => [...prev, newPet]);
            toast.success(`Питомец "${newPet.name}" добавлен`);
            setFormData({ name: '', type: '', breed: '', age: 0, weight: 0, commonInfo: '' });
        } catch (error: unknown) {
            if (error instanceof AxiosError) {
                console.error("Ошибка при добавлении питомца", error);
                const message = error.response?.data?.message || "Ошибка при добавлении питомца";
                toast.error(message);
            } else if (error instanceof Error) {
                console.error("Ошибка при добавлении питомца", error);
                toast.error(error.message || "Ошибка при добавлении питомца");
            } else {
                console.error("Неизвестная ошибка при добавлении питомца", error);
                toast.error("Ошибка при добавлении питомца");
            }
        }
    };

    const handlePetClick = (pet: Pet) => {
        setSelectedPet(pet);
    };

    const handlePetUpdate = async () => {
        if (!selectedPet) return;
        try {
            const updated = await updatePet(selectedPet.id, selectedPet);
            setPets(prev => prev.map(p => (p.id === updated.id ? updated : p)));
            toast.success('Питомец обновлен');
            setSelectedPet(null);
        } catch {
            toast.error('Ошибка при обновлении');
        }
    };

    const handlePetDelete = async () => {
        if (!selectedPet) return;
        try {
            await deletePet(selectedPet.id);
            setPets(prev => prev.filter(p => p.id !== selectedPet.id));
            toast.success('Питомец удален');
            setSelectedPet(null);
        } catch {
            toast.error('Ошибка при удалении');
        }
    };

    return (
        <div className={styles.content}>
            <div className={styles.heading}>
                <h1>Мои питомцы</h1>
                <div className={styles.line} />
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label htmlFor="name">Кличка:</label>
                    <input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="type">Вид:</label>
                    <input
                        id="type"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="breed">Порода:</label>
                    <input
                        id="breed"
                        name="breed"
                        value={formData.breed}
                        onChange={handleChange}
                    />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="age">Возраст:</label>
                    <input
                        id="age"
                        name="age"
                        type="number"
                        min={0}
                        value={formData.age}
                        onChange={handleChange}
                    />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="weight">Вес (кг):</label>
                    <input
                        id="weight"
                        name="weight"
                        type="number"
                        step="0.1"
                        min={0}
                        value={formData.weight}
                        onChange={handleChange}
                    />
                </div>
                <div className={styles.formGroup} style={{ gridColumn: '1 / 3' }}>
                    <label htmlFor="commonInfo">Доп. информация:</label>
                    <textarea
                        id="commonInfo"
                        name="commonInfo"
                        value={formData.commonInfo}
                        onChange={handleChange}
                    />
                </div>
                <div className={styles.buttonContainer}>
                    <button type="submit">Добавить питомца</button>
                </div>
            </form>

            <div className={styles.cardContainer}>
                {pets.map((pet) => (
                    <PetCard key={pet.id} {...pet} onClick={() => handlePetClick(pet)} />
                ))}
            </div>

            {selectedPet && (
                <div className={styles.modal}>
                    <div className={styles.modalContent}>
                        <h2>Редактировать питомца</h2>

                        <h3>Кличка</h3>
                        <input
                            value={selectedPet.name}
                            onChange={(e) => setSelectedPet({ ...selectedPet, name: e.target.value })}
                        />

                        <h3>Вид</h3>
                        <input
                            value={selectedPet.type}
                            onChange={(e) => setSelectedPet({ ...selectedPet, type: e.target.value })}
                        />

                        <h3>Порода</h3>
                        <input
                            value={selectedPet.breed}
                            onChange={(e) => setSelectedPet({ ...selectedPet, breed: e.target.value })}
                        />

                        <h3>Возраст</h3>
                        <input
                            type="number"
                            value={selectedPet.age}
                            onChange={(e) => setSelectedPet({ ...selectedPet, age: Number(e.target.value) })}
                        />

                        <h3>Вес (кг)</h3>
                        <input
                            type="number"
                            value={selectedPet.weight}
                            onChange={(e) => setSelectedPet({ ...selectedPet, weight: Number(e.target.value) })}
                        />

                        <h3>Доп. информация</h3>
                        <textarea
                            value={selectedPet.commonInfo}
                            onChange={(e) => setSelectedPet({ ...selectedPet, commonInfo: e.target.value })}
                        />

                        <div className={styles.modalActions}>
                            <button onClick={handlePetUpdate}>Сохранить</button>
                            <button onClick={handlePetDelete}>Удалить</button>
                            <button className="cancel" onClick={() => setSelectedPet(null)}>Отмена</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserPets;
