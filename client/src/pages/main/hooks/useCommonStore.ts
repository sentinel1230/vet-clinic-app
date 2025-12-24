import { useContext } from "react"
import { CommonContext } from "../context/CommonContex"

export const useCommonStore = () => {
    const { commonStore } = useContext(CommonContext)
    return {
        aboutCardData: commonStore.aboutCardsData,
        locationCardData: commonStore.locationCardsData
    }
}