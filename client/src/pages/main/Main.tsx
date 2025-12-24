import styles from './Main.module.css';
import Image from '../../assets/photos/close-up-veterinary-doctor-taking-care-pet.jpg';
import Line from '../../components/line/Line';
import AboutCardList from './components/aboutCard/AboutCardList';
import { useCommonStore } from './hooks/useCommonStore';

const Main: React.FC = () => {
    const { aboutCardData } = useCommonStore();

    return (
        <div className={styles.main}>
            <div className={styles.slider}>
                <img alt='' src={Image} className={styles.backgroundImage} />
                <div className={styles.content}>
                    <h1>Филиал ветеринарных клиник</h1>
                </div>
            </div>
            <section className={styles.about}>
                <div className={styles.aboutUs}>
                    <h2>О нас</h2>
                    <Line />
                </div>
                <AboutCardList cards={aboutCardData} />
            </section>
        </div>
    )
};

export default Main