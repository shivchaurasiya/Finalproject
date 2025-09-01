import React from 'react'
import { Link } from 'react-router-dom'

function Header() {
    return (
        <>
            <nav className="navbar bg-dark navbar-dark navbar-expand-md fixed-top">
                <div className="container-fluid">
                    <a href="" className="navbar-brand">
                        <img src="https://pn-paul.netlify.app/image/ff-logo-02.png" alt="" className="weblogo" />
                        <img src="https://pn-paul.netlify.app/image/logo-for-mobile.png" alt="" className='moblogo' />
                    </a>
                    {/* mobile-view */}
                    <button className='navbar-toggler' data-bs-toggle="collapse" data-bs-target="#a">
                        <span className='navbar-toggler-icon'></span>
                    </button>
          {/* menu -div -start */}
                    <div className="collapse navbar-collapse" id="a">
                        <ul className="navbar-nav ms-auto text-center">
                            <li><Link to="/" className="nav-link">Home</Link></li>
                            <li><Link to="/about" className="nav-link">About</Link></li>
                            <li><Link to= "/brand"className="nav-link">Brand</Link></li>
                            <li><Link to="/ourteam" className="nav-link">Our Team</Link></li>
                            <li><Link to="/contact" className="nav-link">Contact</Link></li>
                        </ul>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Header
