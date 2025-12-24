import styles from './Footer.module.css';

const Footer = () => {

    return (
        <footer className={styles.footer}>
            <div className={styles.contactsContainer}>
                Наши контакты: 
            </div>
            <div className={styles.mediaContainer}>
                Наши соцсети: 
            </div>
        </footer>
    )
};

export default Footer;