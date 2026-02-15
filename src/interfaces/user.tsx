import { User } from "./IUser";

export interface IUser {
  data: User|undefined,
  isLoggedIn: boolean,
  onboarded: boolean,
  role: any,
  referral_code?: string,
}


export interface GoogleSignInResponse {
  type: 'success' | 'error';
  data: {
    scopes: string[];
    serverAuthCode: string;
    idToken: string;
    user: {
      photo: string;
      givenName: string;
      familyName: string;
      email: string;
      name: string;
      id: string;
    };
  };
}