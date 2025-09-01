import React from 'react'

function Home() {
  return (
    <>
     <div>
        <img
          src="https://pn-paul.netlify.app/image/slider1.jpg"
          alt=""
          className="w-100"
        />
      </div>

      {/* Welcome Section */}
      <div className="container">
        <h2 className="a mb-3">
          Welcome To <b style={{ color: 'orange' }}>FIRST FIDDLE</b>
        </h2>
        <div className="row">
          <div className="col-md-7">
            <p>
              First Fiddle Restaurants, one of India's most prominent F&B companies in the casual dining sector, is
              headed by Priyank Sukhija. Starting the journey from Lazeez Affair in 1999 to Miso Sexy and Bougie
              in 2022, we have created wave after wave in the industry with over 30+ restaurants, brands, and
              franchises across India.
            </p>
            <div className="text-center">
              <button className="btn btn-success">Read More...</button>
            </div>
          </div>
          <div className="col-md-5 text-center">
            <img
              src="https://pn-paul.netlify.app/image/first.jpg"
              alt=""
              className="img12"
            />
          </div>
        </div>
      </div>

      {/* Media Mentions Section */}
      <div className="container-fluid bg-dark py-5 text-white">
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <h2>MEDIA MENTIONS</h2>
            <p>
              We've been making splashes and headlines since 1999 for our innovative concepts and
              aesthetic ideations, experimental gastronomic affairs, and exotic mixology. We’ve made our way from
              the heart of the country into the hearts of its people!
            </p>
            <button className="btn btn-info">Read more...</button>
          </div>
        </div>
      </div>

      {/* Our Brands Section */}
      <div className="container my-5">
        <h1 className="text-center ex">
          <span className="d-inline">"Explore"</span>{' '}
          <span className="d-inline" style={{ color: 'orange' }}>
            OUR BRANDS
          </span>
        </h1>
        <div className="row">
          {[1, 2, 3, 4].map((item, index) => (
            <div className="col-md-3" key={index}>
              <div
                className="card shadow mt-4"
                data-aos={
                  ['fade-right', 'fade-up', 'fade-down', 'fade-up'][index]
                }
                data-aos-duration="1000"
                data-aos-delay={(index + 1) * 200}
              >
                <img
                  src={`https://pn-paul.netlify.app/image/ffpic${item}.jpg`}
                  className="card-img-top"
                  alt={`Brand ${item}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Experience Our Concepts Section */}
      <div className="container-fluid bg-dark py-5 text-white">
        <div className="row">
          <div className="col-md-2"></div>
          <div
            className="col-md-8 text-white aos-init aos-animate"
            style={{ paddingTop: '140px' }}
            data-aos="fade-up"
            data-aos-anchor-placement="bottom-bottom"
            data-aos-delay="200"
            data-aos-duration="1000"
          >
            <h1 className="text-center aa">EXPERIENCE OUR CONCEPTS</h1>
            <p>
              Moving beyond just offering Indian, international, and fusion cuisines, our restaurants create magic
              with our special events, mood-setting music, Insta-worthy aesthetics, and tongue-tingling
              signatures! Head over to experience it for yourself!
            </p>
            <div className="text-center">
              <button className="btn btn-success">Know More...</button>
            </div>
          </div>
        </div>
      </div>

   

      

          </>

          )
}

          export default Home
