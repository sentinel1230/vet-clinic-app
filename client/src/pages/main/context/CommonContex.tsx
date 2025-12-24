import { createContext } from "react";
import CommonStore from "../../../store/CommonStore";

export interface ICommonContext {
    commonStore: CommonStore
}

const commonStore = new CommonStore();
export const CommonContext = createContext<ICommonContext>({ commonStore });