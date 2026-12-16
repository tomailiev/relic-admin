import { User } from "firebase/auth";
import { createContext, Dispatch, SetStateAction } from "react";
import { Organization, UserData } from "../types/DB";

export interface UserContextType {
    currentUser: User | null;
    setCurrentUser: Dispatch<SetStateAction<User | null>>;
    profile: UserData | null;
    setProfile: Dispatch<SetStateAction<UserData | null>>;
    organization: Organization | null;
}

const UserContext = createContext<UserContextType>({ currentUser: null, setCurrentUser: () => { }, profile: null, setProfile: () => { }, organization: null });

export default UserContext;