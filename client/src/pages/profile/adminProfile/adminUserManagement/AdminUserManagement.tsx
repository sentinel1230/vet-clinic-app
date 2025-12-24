import { useState, useContext } from 'react';
import styles from './AdminUserManagement.module.css';
import { getAllUsers, updateUserRole, deleteUser } from '../../../../http/adminAPI';
import { CustomJwtPaylod } from '../../../../http/types';
import UserCard from '../components/userCard/UserCard';
import { ROLE_ADMIN, ROLE_USER, ROLE_VET } from '../../../../utils/consts';
import { Context } from '../../../../main';

const AdminUserManagement = () => {
    const { userData } = useContext(Context);
    const currentUserId = userData?.user?.id;

    const [users, setUsers] = useState<CustomJwtPaylod[]>([]);

    const fetchUsers = async () => {
        const data = await getAllUsers();
        const filtered = data.filter(user => user.id !== currentUserId);
        setUsers(filtered);
    };

    const handleRoleChange = async (id: string, role: string) => {
        await updateUserRole(id, role);
        fetchUsers();
    };

    const handleDelete = async (id: string) => {
        const confirmed = globalThis.confirm('Вы уверены, что хотите удалить этого пользователя?');
        if (!confirmed) return;

        await deleteUser(id);
        fetchUsers();
    };

    const userClients = users.filter(user => user.role === ROLE_USER);
    const userVets = users.filter(user => user.role === ROLE_VET);
    const userAdmins = users.filter(user => user.role === ROLE_ADMIN);

    return (
        <div className={styles.container}>
            <div className={styles.heading}>
                <h1>Клиенты</h1>
                <div className={styles.line} />
            </div>
            <div className={styles.userGrid}>
                {userClients.map(user => (
                    <UserCard
                        key={user.id}
                        user={user}
                        onRoleChange={handleRoleChange}
                        onDelete={handleDelete}
                    />
                ))}
            </div>

            <div className={styles.heading}>
                <h1>Ветеринары</h1>
                <div className={styles.line} />
            </div>
            <div className={styles.userGrid}>
                {userVets.map(user => (
                    <UserCard
                        key={user.id}
                        user={user}
                        onRoleChange={handleRoleChange}
                        onDelete={handleDelete}
                    />
                ))}
            </div>

            <div className={styles.heading}>
                <h1>Администраторы</h1>
                <div className={styles.line} />
            </div>
            <div className={styles.userGrid}>
                {userAdmins.map(user => (
                    <UserCard
                        key={user.id}
                        user={user}
                        onRoleChange={handleRoleChange}
                        onDelete={handleDelete}
                    />
                ))}
            </div>
        </div>
    );
};

export default AdminUserManagement;
