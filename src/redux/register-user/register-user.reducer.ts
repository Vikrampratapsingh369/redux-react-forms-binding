import * as registerActions from './register-user.action';
import {User} from "../../models/User";


export interface  UserState{
    user: User
}

let initialState: UserState = {
    user:{
        username: '',
        email: '',
        password: '',
        designation: '',
        bio: '',
        terms:false
    }
};
export const reducer = (state = initialState, action: registerActions.ActionType):UserState => {
    switch (action.type) {
        case registerActions.REGISTER_USER:
            return {
                user: action.payload.user
            };
        default:return state;
    }
};