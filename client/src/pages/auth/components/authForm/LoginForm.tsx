import { useContext, useState } from 'react';
import { login } from '../../../../http/userAPI';
import styles from './AuthForm.module.css';
import { Context } from '../../../../main';
import { useNavigate } from 'react-router-dom';
import { PROFILE_ROUTE } from '../../../../utils/consts';

const LoginForm = () => {

    const { userData } = useContext(Context);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const [errors, setErrors] = useState<{ email?: string, password?: string }>({});

    const logIn = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const user = await login(email, password);
            if (!user.isActivated) {
                setErrors(prev => ({ ...prev, email: 'Аккаунт не активирован. Проверте почту' }));
                return;
            }

            userData.setUser(user);
            userData.setIsAuth(true);
            navigate(PROFILE_ROUTE);

            setErrors({});
        } catch (e: unknown) {
            const axiosError = e as {
                response?: {
                    data?: {
                        errors?: Array<{ path: string; msg: string }>;
                        message?: string;
                    }
                }
            };

            const data = axiosError.response?.data;
            if (data?.errors?.length) {
                const newErrors = data.errors.reduce<Record<string, string>>((acc, err) => {
                    if (err.path === 'email' || err.path === 'password') {
                        acc[err.path] = err.msg;
                    }
                    return acc;
                }, {});
                setErrors(newErrors);
            } else if (data?.message) {
                setErrors({ password: data.message });
            } else {
                alert('Произошла непредвидимая ошибка');
            }
        }
    };

    return (
        <form className={styles.authForm} onSubmit={logIn}>
            <div className={styles.inputs}>
                <div className={styles.inputGroup}>
                    <label htmlFor='email'>Введите почту</label>
                    <input
                        value={email}
                        onChange={e => {
                            setEmail(e.target.value)
                            setErrors(prev => ({ ...prev, email: undefined }))
                        }} />
                    {errors.email && <div className={styles.error}>{errors.email}</div>}
                    {errors.password && <div className={styles.error}>{errors.password}</div>}
                </div>
                <div className={styles.inputGroup}>
                    <label htmlFor='password'>Введите пароль</label>
                    <input
                        type="password"
                        value={password}
                        onChange={e => {
                            setPassword(e.target.value)
                            setErrors(prev => ({ ...prev, email: undefined }))
                        }} />
                </div>
            </div>
            <button className={styles.formBtn} type='submit'>Войти</button>
        </form>
    )
};

export default LoginForm;