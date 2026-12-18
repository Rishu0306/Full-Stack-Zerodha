import React from "react";

function Hero() {
  const linkStyle = {
    color: "white",
    fontSize: "16px",
    marginRight: "18px",
    textDecoration: "underline",
    lineHeight: "1.8",
  };

  return (
    <section
      className="container-fluid"
      id="supportHero"
      style={{
        backgroundColor: "rgb(56, 126, 209)",
        color: "white",
        padding: "30px 0",
        minHeight: "300px",
      }}
    >
      {/* TOP SECTION */}
      <div
        id="supportWrapper"
        style={{
          width: "1000px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h4
          style={{
            fontSize: "22px",
            fontWeight: "400",
            margin: "0",
          }}
        >
          Support Portal
        </h4>

        <a
          href="#"
          style={{
            color: "white",
            fontSize: "16px",
            textDecoration: "underline",
          }}
        >
          Track Tickets
        </a>
      </div>

      {/* MAIN SECTION */}
      <div
        style={{
          width: "1000px",
          margin: "60px auto 0",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {/* LEFT SECTION */}
        <div
          style={{
            width: "60%",
          }}
        >
          <h1
            style={{
              fontSize: "24px",
              fontWeight: "400",
              lineHeight: "1.5",
              margin: "0 0 15px",
              maxWidth: "600px",
            }}
          >
            Search for an answer or browse help topics
            <br />
            to create a ticket
          </h1>

          <input
            type="text"
            placeholder="Eg. how do I activate F&O, why is my order getting rejected.."
            style={{
              width: "80%",
              height: "55px",
              padding: "10px 15px",
              fontSize: "16px",
              border: "none",
              borderRadius: "5px",
              boxSizing: "border-box",
            }}
          />

          {/* LINKS */}
          <div
            style={{
              marginTop: "10px",
            }}
          >
            <a href="#" style={linkStyle}>
              Track account opening
            </a>

            <a href="#" style={linkStyle}>
              Track segment activation
            </a>

            <a href="#" style={linkStyle}>
              Intraday margins
            </a>

            <a href="#" style={linkStyle}>
              Kite user manual
            </a>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div
          style={{
            width: "35%",
          }}
        >
          <h1
            style={{
              fontSize: "24px",
              fontWeight: "400",
              margin: "0 0 10px",
            }}
          >
            Featured
          </h1>

          <ol
            style={{
              margin: "0",
              paddingLeft: "30px",
              fontSize: "16px",
              lineHeight: "2",
            }}
          >
            <li>
              <a
                href="#"
                style={{
                  color: "white",
                  fontSize: "16px",
                  textDecoration: "underline",
                }}
              >
                Current Takeovers and Delisting - January 2026
              </a>
            </li>

            <li>
              <a
                href="#"
                style={{
                  color: "white",
                  fontSize: "16px",
                  textDecoration: "underline",
                }}
              >
                Latest Intraday leverages - MIS & CO
              </a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
