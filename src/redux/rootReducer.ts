import {combineReducers} from "redux";
import * as registerReducer from './register-user/register-user.reducer'

let reducer = combineReducers({
    registerKey:registerReducer.reducer
});
export default reducer;