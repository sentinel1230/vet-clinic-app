import { AxiosError } from 'axios';
import { observer } from 'mobx-react-lite';
import { Context } from '../../../../main';
import { useContext, useRef, useState } from 'react';
import styles from './ProfileNavBar.module.css';
import images from '../../../../assets/ImageExorter';
import { NavLink } from 'react-router-dom';
import { ProfileMenuConfig } from './ProfileMenuConfig';
import { buildProfilePath } from '../../../../utils/pathBuilder';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { updateProfileImage } from '../../../../http/userAPI';

const ProfileNavBar = observer(() => {
    const { userData } = useContext(Context);
    const userRole = userData?.user?.role;

    const fileInputRef = useRef<HTMLInputElement>(null);

    const menuItems = userRole
        ? ProfileMenuConfig.filter(item => item.roles.includes(userRole))
        : [];

    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const handleImageClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedImage(URL.createObjectURL(file));

            try {
                const formData = new FormData();
                formData.append('image', file);
                const updatedUser = await updateProfileImage(formData);
                userData.setUser(updatedUser);
                toast.success('Фотография профиля успешно обновлена!');
            } catch (error: unknown) {
                if (error instanceof AxiosError) {
                    console.error("Ошибка при обновлении фотографии профиля", error);
                    const message = error.response?.data?.message || "Ошибка при обновлении фотографии профиля";
                    toast.error(message);
                } else if (error instanceof Error) {
                    console.error("Ошибка при обновлении фотографии профиля", error);
                    toast.error(error.message || "Ошибка при обновлении фотографии профиля");
                } else {
                    console.error("Неизвестная ошибка при обновлении фотографии профиля", error);
                    toast.error("Ошибка при обновлении фотографии профиля");
                }
            }
        }
    }

    return (
        <div className={styles.profileNavBar}>
            <div className={styles.profileInfo}>
                <button className={styles.imageContainer} onClick={handleImageClick}>
                    <input
                        type="file"
                        style={{ display: 'none' }}
                        accept="image/*"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                    />
                    {selectedImage || userData?.user?.profileImage ? (
                        <img
                            alt=''
                            src={
                                selectedImage ||
                                `${import.meta.env.VITE_REACT_APP_API_URL}/static/uploads/${userData?.user?.profileImage}`
                            }
                        />
                    ) : (
                        <img alt='' src={images.ProfilePhoto} />
                    )}
                </button>
                <div className={styles.nameContainer}>
                    <h2>{`@${userData?.user?.email.split('@')[0]}`}</h2>
                </div>
            </div>
            <div className={styles.navContainer}>
                <h1>Меню</h1>
                <nav className={styles.navBar}>
                    <ul>
                        {menuItems.map((item) => (
                            <li key={item.path}>
                                <NavLink to={buildProfilePath(item.path)}>{item.label}</NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </div>
    );
});

export default ProfileNavBar;