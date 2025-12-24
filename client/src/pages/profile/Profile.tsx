import styles from './Profile.module.css';
import { observer } from 'mobx-react-lite';
import { Outlet } from 'react-router-dom';
import ProfileNavBar from './components/profileNavBar/ProfileNavBar';

const Profile = observer(() => {
    return (
        <div className={styles.profile}>
            <div className={styles.navBarContainer}>
                <ProfileNavBar />
            </div>
            <div className={styles.outletContentContainer}>
                <Outlet />
            </div>
        </div>
    );
});

export default Profile

