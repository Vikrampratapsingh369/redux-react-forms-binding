// import user interface from model User.ts
import {User} from "../../models/User";

// First Create the REGISTER_USER
export const REGISTER_USER: string='REGISTER_USER';

export interface ActionType{
    type:string;
    payload:{
        user:User;
    }
}
export const registerUser=(user:User):ActionType => {
    return{
        type:REGISTER_USER,
        payload:{
            user:user
        }
    }
};