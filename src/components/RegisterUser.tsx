import React, { useState } from "react";
import { User } from "../models/User";
import * as registerActions from "../redux/register-user/register-user.action";
import { useDispatch } from "react-redux";

interface IProps {}

interface IState {
    user: User;
}

const RegisterUser: React.FC<IProps> = () => {
    //const dispatch = useDispatch();
    const dispatch = useDispatch();

    const [state, setState] = useState<IState>({
        user: {
            username: "",
            email: "",
            password: "",
            designation: "",
            bio: "",
            terms: false
        }
    });

    // Update Input
    const updateInput = (
        event: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >
    ) => {
        setState({
            user: {
                ...state.user,
                [event.target.name]: event.target.value
            }
        });
    };

    // Update Checkbox
    const updateTerms = (event: React.ChangeEvent<HTMLInputElement>) => {
        setState({
            user: {
                ...state.user,
                [event.target.name]: event.target.checked
            }
        });
    };

    // Submit Register
    const submitRegister = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        dispatch(registerActions.registerUser(state.user));
    };

    const { user } = state;

    return (
        <React.Fragment>
            <pre>{JSON.stringify(state)}</pre>
            <section className="mt-3">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4">

                            <div className="card">
                                <div className="card-header bg-success text-white">
                                    <h4>Register User</h4>
                                </div>

                                <div className="card-body bg-light">
                                    <form onSubmit={submitRegister}>

                                        <div className="mb-2">
                                            <input
                                                name="username"
                                                value={user.username}
                                                onChange={updateInput}
                                                type="text"
                                                className="form-control"
                                                placeholder="Username"
                                            />
                                        </div>

                                        <div className="mb-2">
                                            <input
                                                name="email"
                                                value={user.email}
                                                onChange={updateInput}
                                                type="email"
                                                className="form-control"
                                                placeholder="Email"
                                            />
                                        </div>

                                        <div className="mb-2">
                                            <input
                                                name="password"
                                                value={user.password}
                                                onChange={updateInput}
                                                type="password"
                                                className="form-control"
                                                placeholder="Password"
                                            />
                                        </div>

                                        <div className="mb-2">
                                            <input
                                                name="designation"
                                                value={user.designation}
                                                onChange={updateInput}
                                                type="text"
                                                className="form-control"
                                                placeholder="Designation"
                                            />
                                        </div>

                                        <div className="mb-2">
                      <textarea
                          name="bio"
                          value={user.bio}
                          onChange={updateInput}
                          className="form-control"
                          placeholder="Bio"
                          rows={5}
                      />
                                        </div>

                                        <div className="mb-2 form-check">
                                            <input
                                                name="terms"
                                                checked={user.terms}
                                                onChange={updateTerms}
                                                type="checkbox"
                                                className="form-check-input"
                                            />
                                            <label className="form-check-label">
                                                Accept Terms
                                            </label>
                                        </div>

                                        <div className="mb-2">
                                            <input
                                                type="submit"
                                                className="btn btn-success btn-sm"
                                                value="Register"
                                            />
                                        </div>

                                    </form>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </React.Fragment>
    );
};

export default RegisterUser;