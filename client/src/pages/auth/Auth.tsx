import { useLocation } from 'react-router-dom';
import styles from './Auth.module.css';
import LoginForm from './components/authForm/LoginForm';
import RegistrationForm from './components/authForm/RegistrationForm';
import { REGISTRATION_ROUTE } from '../../utils/consts';

const Auth = () => {
    const location = useLocation();
    const isRegistrationPage = location.pathname === REGISTRATION_ROUTE;

    return (
        <div className={styles.auth}>
            <div className={styles.textContainer}>
                <h1>{isRegistrationPage ? 'Регистрация' : 'Вход'}</h1>
                <p>Добро пожаловать !</p>
            </div>
            {isRegistrationPage ? <RegistrationForm /> : <LoginForm />}
        </div>
    )
};

export default Auth;