import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { createUser } from '../services/userThunks'
import { useDispatch, useSelector } from 'react-redux'
import Lottie from "lottie-react";
import successAnimation from "../animations/success.json";

const Signup = () => {
    const { user, status, error } = useSelector((state) => state.user);
    const [passwordMatch, setPasswordMatch] = useState(true);
    const [formData, setFormData] = useState(
        {
            name: "",
            email: "",
            mobile: "",
            password: ""
        }
    )

    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault()
        dispatch(createUser(formData));
    }

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name == 'confirmPassword') {
            setPasswordMatch(formData.password === value)
        } else {

            setFormData({ ...formData, [name]: value })
        }
    }

    if (status === 'success') {
        console.log('Current status:', status);
        return (
            <div style={{ width: "30%", margin: "5% 35%", border: "2px solid grey", borderRadius: "10px", padding: "35px" }}>
                <Lottie
                    animationData={successAnimation}
                    loop={true}
                />
                <br />
                <h3 style={{ color: "green" }}>Your account has been created successfully!</h3><br />
                <Link to={"/login"}>
                    <a class="link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-75-hover" href="#">
                        Login Now
                    </a>
                </Link>
            </div>

        );
    }

    return (
        <div style={{ width: "30%", margin: "5% 35%", border: "2px solid grey", borderRadius: "10px", padding: "35px" }}>
            <h3>Create an Account!</h3><br />

            {status == 'failed' ? <div className="alert alert-danger text-danger" role="alert">
                {error}
            </div> : ''}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="exampleInputMobile1" className="form-label" >
                        Name
                    </label>
                    <input
                        type="text"
                        className="form-control"
                        id="name"
                        name='name'
                        onChange={handleChange}
                        value={formData.name}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="exampleInputEmail1" className="form-label">
                        Email address
                    </label>
                    <input
                        type="email"
                        className="form-control"
                        name='email'
                        id="email"
                        aria-describedby="emailHelp"
                        onChange={handleChange}
                        value={formData.email}


                    />
                    <div id="emailHelp" className="form-text" style={{ textDecoration: "none", color: "white" }}>
                        We'll never share your email with anyone else.
                    </div>
                </div>
                <div className="mb-3">
                    <label htmlFor="mobile" className="form-label">
                        Mobile
                    </label>
                    <input
                        type="mobile"
                        className="form-control"
                        id="mobile"
                        name="mobile"
                        onChange={handleChange}
                        value={formData.mobile}

                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="exampleInputPassword1" className="form-label">
                        Password
                    </label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        onChange={handleChange}
                        value={formData.password}
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                        Confirm Password
                    </label>
                    <input
                        type="password"
                        className="form-control"
                        id="confirmPassword"
                        name="confirmPassword"
                        onChange={handleChange}
                    />
                    {!passwordMatch ?
                        <div id="passwordHelp" className="form-text" style={{ textDecoration: "none", color: "red" }}>
                            Password doesn't match.
                        </div>
                        : ''}
                </div>
                <button type="submit" className="btn btn-primary">
                    {status == 'loading' ? <div className="spinner-border spinner-border-sm text-light" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div> : ''}
                    &nbsp;Signup
                </button>
            </form><br />
            <p>Already have an account?
                <Link to={"/login"}>
                    <a class="link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-75-hover" href="#">
                        &nbsp;Login.
                    </a>
                </Link>
            </p>
        </div>
    )
}

export default Signup
