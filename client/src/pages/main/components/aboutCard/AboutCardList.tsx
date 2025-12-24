import { IAboutCardData } from "../../../../store/CommonStore";
import AboutCard from "./AboutCard";
import styles from './AboutCardList.module.css'

interface Props {
    cards: IAboutCardData[];
}

const AboutCardList: React.FC<Props> = ({ cards }) => {
    return (
        <div className={styles.content}>
            {cards.map(card => (
                <AboutCard
                    key={card.id}
                    title={card.title}
                    description={card.description}
                    image={card.image}
                    reverse={card.id % 2 === 0} />
            ))}
        </div>
    )
}

export default AboutCardList;