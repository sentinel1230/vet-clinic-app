import { makeAutoObservable } from "mobx";
import { CustomJwtPaylod } from "../http/types";

export default class UserStore {
  private _isAuth: boolean = false;
  private _user: CustomJwtPaylod | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  setIsAuth(bool: boolean) {
    this._isAuth = bool;
  }

  setUser(user: CustomJwtPaylod | null) {
    this._user = user;
  }

  get isAuth() {
    return this._isAuth;
  }

  get user() {
    return this._user;
  }
}