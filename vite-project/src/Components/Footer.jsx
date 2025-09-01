import React from 'react'

function Footer() {
  return (
    <>

      {/* footer section  */}
      <div className="container-fluid">
        <div className="row" style={{ backgroundColor: "#111215" }}>
          <div className="col-md-1"></div>
          <div className="col-md-3">
            <img 
              src="https://pn-paul.netlify.app/image/ff-logo-02.png" 
              style={{ width: "80%", marginTop: "2cm" }} 
              alt=""
            />
          </div>

          <div className="col-md-1"></div>
          <div className="col-md-6">
            <h1 className="aaa text-light mt-4">
              <span style={{ color: "orange" }}>Contact </span>
              <span>US</span>
            </h1>

            <p className="contact-para">
              We're a team focusing on redefining the way the hospitality industry works by
              bringing in concept based restaurants across India. We are truly committed to catering to the
              ever-changing cosmopolitan taste of the customer and revolutioning the F & B industry!
            </p>

            <div className="row">
              <div className="col-md-6">
                <h6 className="aaa" style={{ color: "orange" }}>Address</h6>
                <p className="text-light">
                  S-357 2nd floor, Block S, Panchsheel Park South, Panchsheel Park, New
                  Delhi, Delhi 110017
                </p>
              </div>

              <div className="col-md-6">
                <h6 className="aaa" style={{ color: "orange" }}>Enquiry</h6>
                <p className="text-light" style={{ marginBottom: "3cm" }}>
                  Email: <b style={{ color: "orange", fontWeight: 400 }}> customercare@firstfiddle.in</b>
                </p>
              </div>

              <div>
                <img 
                  src="https://pngimg.com/uploads/facebook_logos/facebook_logos_PNG19759.png" 
                  alt="" width="30"
                />
                <img 
                  src="https://logos-world.net/wp-content/uploads/2020/04/Instagram-icon-Logo-2016-present.png"
                  alt="" width="30"
                /> 
              </div>

            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default Footer
