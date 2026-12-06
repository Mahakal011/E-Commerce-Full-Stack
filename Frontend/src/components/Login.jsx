import React, { useState } from 'react'
import { Link ,useNavigate } from 'react-router-dom'
import { loginUser } from '../services/userThunks'
import { useDispatch, useSelector } from 'react-redux'



const Login = () => {
    const { token,isLoggedIn, status, error } = useSelector((state) => state.login);

    const [formData, setFormData] = useState(
        {
            email: "",
            password: ""
        }
    );
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault()
        
        dispatch(loginUser(formData));
        console.log('Logging in with:', formData);
        debugger
        if (isLoggedIn ){
            navigate("/search");
        }
        navigate("/");
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };


    // if (status === 'success') {
        
    //     return (
    //         <div style={{ width: "30%", margin: "5% 35%", border: "2px solid grey", borderRadius: "10px", padding: "35px" }}>
    //             {/* <Lottie
    //                 animationData={successAnimation}
    //                 loop={false}
    //                 style={{ height: 200, width: 200 }}
    //             /> */}
    //             hello
    //             <br />
    //             <h3 style={{ color: "green" }}>You are loggedin successfully!</h3><br />
    //             <Link to="/">
    //                 <a class="link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-75-hover" href="#">
    //                     Go to DashBoard
    //                 </a>
    //             </Link>
    //         </div>

    //     );
    // }

    return (
        <div style={{ width: "30%", margin: "5% 35%", border: "2px solid grey", borderRadius: "10px", padding: "35px" }}>
            <h3>Welcome Back !</h3><br />

            {status === 'failed' && (
                <div className="alert alert-danger text-danger" role="alert">
                    {error}
                </div>
            )}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">
                        Email address
                    </label>
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <div id="emailHelp" className="form-text" style={{ textDecoration: "none", color: "grey" }}>
                        We'll never share your email with anyone else.
                    </div>
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">
                        Password
                    </label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-3 form-check">
                    <input type="checkbox" className="form-check-input" id="cbxRememberMe" />
                    <label className="form-check-label" htmlFor="cbxRememberMe">
                        Remember me
                    </label>
                </div>
               
                <button type="submit" className="btn btn-primary">
                    {status == 'loading' ? <div className="spinner-border spinner-border-sm text-light" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div> : ''}
                    &nbsp;Login
                   </button>
            </form><br />
            <p>Don't have an account?
                <Link to={"/signup"}>
                    <a class="link-offset-2 link-offset-3-hover link-underline link-underline-opacity-0 link-underline-opacity-75-hover" href="#">
                        &nbsp;Create one now.
                    </a>
                </Link>
            </p>


        </div>
    )
}

export default Login
