import images from "../assets/ImageExorter";

export interface IAboutCardData {
    id: number;
    title: string;
    description: string;
    image: string;
}

export interface ILocationCard {
    image: string;
}

export default class CommonStore {
    private readonly  _aboutCardsData: IAboutCardData[];
    private readonly _locationCardsData: ILocationCard[];

    constructor() {
        this._aboutCardsData = [
            {
                id: 1,
                title: 'Сервис',
                description:
                    `Мы предлагаем широкий спектр ветеринарных услуг: от профилактики до сложных операций.
                    Забота о вашем питомце — наша главная задача.`,
                image: images.image_2
            },
            {
                id: 2,
                title: 'Врачи',
                description:
                    `В нашей команде работают опытные и внимательные специалисты,
                    готовые помочь вашему любимцу в любой ситуации.`,
                image: images.image_6
            },
            {
                id: 3,
                title: 'Клиники',
                description:
                    `Наши современные клиники удобно расположены по городу и оснащены
                    всем необходимым для быстрой и качественной помощи животным`,
                image: images.image_5
            }
        ];

        this._locationCardsData = [
            {
                image: images.image_7
            },
            {
                image: images.image_4
            },
            {
                image: images.image_3
            },
            {
                image: images.image_8
            },
        ];
    }

    get aboutCardsData(): IAboutCardData[] {
        return this._aboutCardsData;
    }

    get locationCardsData(): ILocationCard[] {
        return this._locationCardsData;
    }
}