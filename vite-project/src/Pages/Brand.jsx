import React from 'react'
import brandImg from "../imagesshivam/firstfiddlebrand.jpg";

function Brand() {
    return (
        <>
            {/* Hero Section */}
            <div style={{ position: "relative", width: "100%", height: "60vh", overflow: "hidden" }}>
                {/* Background Image */}
                <img
                    src={brandImg}
                    alt="Brand"
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
                />
                {/* Overlay Text */}
                <div
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        color: "white",
                        textAlign: "center",
                        padding: "10px",
                    }}
                >
                    <h1
                        style={{
                            fontSize: "1.5cm",
                            fontFamily: "prague",
                            textTransform: "uppercase",
                            textShadow: "2px 2px 8px rgba(0,0,0,0.7)",
                        }}
                    >
                        BRAND
                    </h1>
                </div>
            </div>

            {/* Container Section */}
            <div className='container'>
                <div className='row'>
                    <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/logo-resize-04-700x466.jpg" alt="brand-1" className="w-100" />
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/logo-resize-07-700x466.jpg" alt="brand-2" className="w-100" />
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/Untitled-design-min.jpg" alt="brand-3" className="w-100" />
                        </div>
                    </div>
                </div>
                {/* ! 2nd -row */}
                <div className='row'>
                    <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/444444.png" alt="brand-4" className="w-100" />
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/555555555555555555.jpg" alt="brand-5" className="w-100" />
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/666666666666.jpg" alt="brand-6" className="w-100" />
                        </div>
                    </div>
                </div>
                {/* ! 3rd-row */}
                <div className='row'>
                    <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/7777.jpg" alt="brand-7" className="w-100" />
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/88888888.jpg" alt="brand-8" className="w-100" />
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/99999999.jpg" alt="brand-9" className="w-100" />
                        </div>
                    </div>
                </div>
                {/* ! 4th-row */}
                <div className='row'>
                    <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/100000000.jpg" alt="brand-10" className="w-100" />
                        </div>
                    </div>
                     <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/01111.png" alt="brand-11" className="w-100" />
                        </div>
                    </div>
                    <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/012222.jpg" alt="brand-12" className="w-100" />
                        </div>
                    </div>
                </div>
                {/* !5th-row */}
                <div className='row'>
                   <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/bougie.jpeg" alt="brand-13" className="w-100" />
                        </div>
                    </div>  
                     <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/01444.png" alt="brand-14" className="w-100" />
                        </div>
                    </div>  
                     <div className='col-md-4'>
                        <div className='card shadow mt-4 ms-4'>
                            <img src="https://pn-paul.netlify.app/image/0155555555.png" alt="brand-15" className="w-100" />
                        </div>
                    </div>  
                </div>
            </div>
        </>
    )
}

export default Brand
