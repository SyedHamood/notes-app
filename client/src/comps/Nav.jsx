import { Link } from "react-router-dom"
import {LogoutHook} from '../context/logoutHOOK'
import { useUserContext } from "../context/useUserContext";


function Nav(){
    const {logout} = LogoutHook();
    const { user } = useUserContext();

    const handleSubmit = (e)=>{
        logout()
        

        
    }

    return(
        <>
            <nav className="navbar navbar-expand-lg bg-light navbar-light shadow-sm">
                <div className="container-fluid mx-3">
                    <div className="navbar-brand "><strong><Link className='text-decoration-none' to={'/'}><span className="nav-link text-dark">Notes</span></Link></strong></div>
                     <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse my-4" id="navbarSupportedContent">
                        <ul className="navbar-nav me-4 ms-auto mb-2 mb-lg-0">
                            {/* //Logout */}
                            {user&&
                            (
                            <div className="d-flex align-items-center">
                            <li className="nav-item">
                                <p className="h5 me-3 mb-3 text-decoration-underline">{user.user.email}</p>
                            </li>
                            <div className="logout me-3 mb-3">
                            
                            <li className="nav-item">
                                <button className="btn btn-outline-success btn-light " onClick={handleSubmit}>Log Out</button>
                            </li>
                            </div>
                            </div>)}

                            {/* Dropdown */} {/* Login/signup */}
                            {!user&&
                            (<div>
                            <li className="nav-item dropdown me-3 ms-1">
                            <span className="nav-link user-drop dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                <i className="bi bi-person-circle"></i>
                            </span>
                            <ul className="dropdown-menu">
                                <Link className='text-decoration-none' to={'/login'}>
                                <li><span className="dropdown-item" href="#">Login</span></li>
                                </Link>
                                <li><hr className="dropdown-divider"/></li>
                                <Link className='text-decoration-none' to={'/signup'}>
                                <li><span className="dropdown-item" href="#">Signup</span></li>
                                </Link>
                            </ul>
                            </li>
                            </div>)}

                            
                            <li className="nav-item">
                                <Link className='text-decoration-none' to={'/see-notes'}>
                                <span  className="nav-link active  bg-danger bg-opacity-10 border border-danger border-start-0 border-end-0 p-2">Notes</span>
                                </Link>
                            </li>
                            
                            <hr></hr>
                            <li className="nav-item">
                            <Link className='text-decoration-none' to={'create-notes'}>
                                <span href="#" className="nav-link active p-2">Create Note +</span>
                            </Link>
                            </li>
                            

                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}
export default Nav