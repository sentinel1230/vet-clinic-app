import styles from './NavBar.module.css';
import { logout as logoutAPI } from '../../http/userAPI';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import logo from '../../assets/logos/vet_clinic_logo.svg';
import { REGISTRATION_ROUTE, PROFILE_ROUTE, LOGIN_ROUTE, SERVICES_ROUTE } from '../../utils/consts';
import { observer } from 'mobx-react-lite';
import { useContext } from 'react';
import { Context } from '../../main';

const NavBar = observer(() => {
    const { userData } = useContext(Context);
    const location = useLocation();
    const navigate = useNavigate();
    const onRegistrationPage = location.pathname === REGISTRATION_ROUTE;
    const onLoginPage = location.pathname === LOGIN_ROUTE;

    const logout = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await logoutAPI();

            userData.setIsAuth(false);
            userData.setUser(null);
            navigate(LOGIN_ROUTE);
        } catch (e) {
            console.error('Ошибка при выходе из аккаунта', e);
        }
    }

    return (
        <div className={styles.navBar}>
            <img alt = 'Логотип' src={logo} className={styles.logo} />
            <nav className={styles.navigation}>
                <ul>
                    <li><NavLink to="/#">Главная</NavLink></li>
                    <li><NavLink to={SERVICES_ROUTE}>Услуги</NavLink></li>
                    {userData.isAuth ? (
                        <>
                            <li><NavLink to={PROFILE_ROUTE}>Профиль</NavLink></li>
                            <li><NavLink to='' onClick={logout}>Выйти</NavLink></li>
                        </>)
                        : <>
                            {onRegistrationPage && (<li><NavLink to={LOGIN_ROUTE}>Вход</NavLink></li>)}
                            {onLoginPage && (<li><NavLink to={REGISTRATION_ROUTE}>Регистрация</NavLink></li>)}
                            {!onRegistrationPage && !onLoginPage && (<li><NavLink to={LOGIN_ROUTE}>Авторизация</NavLink></li>)}
                        </>}
                </ul>
            </nav>
        </div>
    )
});

export default NavBar