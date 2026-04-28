export interface UserData {
  fullName: string;
  career: string;
  email: string;
  phone: string;
  bio: string;
  university: string;
}

export interface UserStore {
  userData: UserData;
  setUserData: (data: Partial<UserData>) => void;
}