import React from "react";
import aboutImg from "../imagesshivam/firstfiddleabout.jpg";   // yaha extension exact match hona chahiye

function About() {
  return (
    <>
      {/* Hero Section */}
      <div style={{ position: "relative", width: "100%", minHeight: "90vh" }}>
        {/* Background Image */}
        <img
          src={aboutImg}
          alt="About"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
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
            OUR STORY
          </h1>
        </div>
      </div>

      {/* 2nd Container */}
      <div className="container" style={{ marginTop: "2cm" }}>
        <h2 className="a">
          "ONCE UPON" <b style={{ color: "orange" }}>AN AFFAIRE</b>
        </h2>
        <div className="row">
          {/* Left Column */}
          <div
            className="col-md-7 aos-init aos-animate"
            data-aos="zoom-out-down"
            data-aos-duration="2000"
            data-aos-delay="200"
          >
            <p className="b">
              First Fiddle Restaurants, formerly known as The Lazeez Affaire
              Group, was conceived in the year 1999 by Priyank Sukhija and
              Y.P. Ashok. Since then, the company has made a name for itself as
              innovators and leaders in the industry. Starting with their first
              brand, Lazeez Affaire, Priyank popularised the concept of fine
              dining at a time when the same was unheard of. Following its
              success, First Fiddle introduced the concept of casual dining with
              brands such as Warehouse Cafe, Tamasha, Lord of The Drinks, Flying
              Saucer Cafe, and more, storming Delhi’s nightlife. With each new
              brand, First Fiddle brought a concept that was never experienced
              or heard of before, such as Plum by Bent Chair, Miso Sexy, Diablo,
              and more. The restaurants are spread all over India in major
              metropolitan cities like New Delhi, Mumbai, Pune, Lucknow and
              more, with plans to expand internationally soon.
            </p>
          </div>

          {/* Right Column */}
          <div
            className="col-md-5 text-center aos-init aos-animate"
            data-aos="flip-left"
            data-aos-duration="2000"
            data-aos-delay="400"
          >
            <img
              src="https://pn-paul.netlify.app/image/first.jpg"
              alt="First Fiddle"
              className="w-100"
            />
          </div>
        </div>
      </div>

      {/* 3rd Container */}
      <div
        className="container-fluid c2"
        style={{ marginTop: "3cm", padding: "3cm 0", background: "#111" }}
      >
        <div className="row">
          <div className="col-md-2"></div>
          <div
            className="col-md-8 aos-init aos-animate"
            data-aos="zoom-in-up"
            data-aos-duration="2000"
            data-aos-delay="400"
            style={{ color: "white", textAlign: "center" }}
          >
            <h1 className="aa">THE GAME CHANGER</h1>
            <p
              style={{
                lineHeight: "40px",
                letterSpacing: "1px",
                wordSpacing: "1px",
                marginTop: "20px",
                fontWeight: "lighter",
                fontSize: "18px",
              }}
            >
              The company is dedicated to being a game changer in the F&B
              industry with the introduction of ‘concept’ restaurants. It is
              committed to catering to the ever-changing cosmopolitan taste of
              its customers & customer satisfaction is an utmost priority.
            </p>
          </div>
        </div>
      </div>
      <div className="container">
        <h1 className="text-center ex">"THE MAN" <b style={{ color: "orange" }}>BEHIND THE FIDDLE</b></h1>
        <div className="row">
          <div
            className="col-md-4 aos-init aos-animate"
            data-aos="fade-right"
            data-aos-duration="2000"
            data-aos-delay="400" >
            <div className="card shadow mt-4">
              <img src="https://pn-paul.netlify.app/image/about-priyank.jpg" alt />
            </div>
          </div>
          <div
            className="col-md-8 aos-init aos-animate"
            data-aos="fade-up"
            data-aos-duration="2000"
            data-aos-delay="400" >
            <p style={{
              lineHeight: "40px",
              letterSpacing: "1px",
              wordSpacing: "1px",
              marginTop: "20px",
              fontWeight: "lighter",
              fontSize: "18px",
            }} >With over 30 restaurants in 23 years under his belt, the prolific restaurateur Priyank Sukhija has become somewhat of a legend in the industry, starting his journey at a mere age of 19. Priyank was the first in his family to venture into business, hailing from a family of lawyers, going on to create an empire in F&B. Following his heart and tongue through his F&B career, Priyank has successfully created some of the most talked-about brands in the industry - Diablo, Lord of the Drinks, Plum by Bent Chair, Lazeez Affaire, Tamasha, The Flying Saucer Cafe, and many more.</p>

          </div>
        </div>
      </div>
      {/* card container */}
      <div className="container">
        <h2 className="a">"JOIN"
          <b style={{ color: "orange" }}>OUR FAMILY</b>
        </h2>
        <div className="row">
          <div
            className="col-md-7 aos-init aos-animate"
            data-aos="fade-right"
            data-aos-duration="2000"
            data-aos-delay="400"

          >
            <p className="b">At First Fiddle Restaurants, we leave no stone unturned to provide the most desirable experience across markets and restaurants. Serving over five lakh customers monthly with 15+ brands and 35+ restaurants, our brands like Diablo, Plum by Bent Chair, Dragonfly Experience, Tamasha, Daddy, JLWA, and more have revolutionized the experience of dining & nightlife for everyone. Exploring a franchise with First Fiddle Restaurants provides you with a large existing customer base besides the added advantage of nation-wide recognition.

            </p>
            <h6>
              <button className="btn btn-warning btn-lg mt-5 text-light"
                style={{ marginBottom: "2cm", marginTop: "3cm" }}>franchise With Us</button>
            </h6>
          </div>
          {/* col-7-end */}
          <div
            className="col-md-5 text-center aos-init aos-animate"
            data-aos="zoom-out-down"
            data-aos-duration="2000"
            data-aos-delay="400" >
            <img src="https://pn-paul.netlify.app/image/333X3322.jpg" alt style={{
              width: "90%"
            }} />
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
