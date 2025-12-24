import styles from './AuthForm.module.css';
import { registration } from '../../../../http/userAPI';
import { useState } from 'react';
import { observer } from 'mobx-react-lite';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const RegistrationForm = observer(() => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');

    const [errors, setErrors] = useState<{ email?: string, password?: string, confirm?: string }>({});

    const signIn = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirm) {
            setErrors(prev => ({ ...prev, confirm: 'Пароли не совпадают' }));
            return;
        }

        try {

            await registration(email, password);
            toast.success('Регистрация прошла успешно! Проверьте почту для активации аккаунта.');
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
        <form className={styles.authForm} onSubmit={signIn}>
            <div className={styles.inputs}>
                <div className={styles.inputGroup}>
                    <label htmlFor='email'>Введите почту</label>
                    <input
                        value={email}
                        onChange={e => {
                            setEmail(e.target.value);
                            setErrors(prev => ({ ...prev, email: undefined }))
                        }} />
                    {errors.email && <div className={styles.error}>{errors.email}</div>}
                </div>
                <div className={styles.inputGroup}>
                    <label htmlFor='pass'>Введите пароль</label>
                    <input
                        type="password"
                        value={password}
                        onChange={e => {
                            setPassword(e.target.value)
                            setErrors(prev => ({ ...prev, password: undefined }))
                        }} />
                    {errors.password && <div className={styles.error}>{errors.password}</div>}
                </div>
                <div className={styles.inputGroup}>
                    <label htmlFor='confirm'>Подтвердите пароль</label>
                    <input
                        type="password"
                        value={confirm}
                        onChange={e => {
                            setConfirm(e.target.value)
                            setErrors(prev => ({ ...prev, confirm: undefined }))
                        }} />
                    {errors.confirm && <div className={styles.error}>{errors.confirm}</div>}
                </div>
            </div>
            <button className={styles.formBtn} type='submit'>Зарегистрироваться</button>
        </form>
    )
});

export default RegistrationForm;