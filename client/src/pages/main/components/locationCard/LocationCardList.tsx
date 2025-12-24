import { ILocationCard } from "../../../../store/CommonStore";
import LocationCard from "./LocationCard";
import styles from './LocationCardList.module.css';

interface Props {
    cards: ILocationCard[];
}

const LocationCardList: React.FC<Props> = ({ cards }) => {
    return(
        <div className={styles.content}>
            {cards.map(card => (
                <LocationCard
                key = {card.image}
                image = {card.image}/>
            ))}
        </div>
    )
}

export default LocationCardList;