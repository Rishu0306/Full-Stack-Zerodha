import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row  text-center">
        <div className="col-12">
          <h1>The Zerodha Universe</h1>
          <p>
            Extend your trading and investment experience even further with our
            partner platforms
          </p>
        </div>
        <div className="col-4 p-3 mt-5">
          <img
            src="./media/smallcaseLogo.png"
            className="universe-logo"
            alt="Smallcase"
          />
          <p className="text-small text-muted">Thematic investment platform</p>
        </div>
        <div className="col-4 p-3  mt-5">
          <img
            src="./media/streakLogo.png"
            className="universe-logo"
            alt="Streak"
          />
          <p className="text-small text-muted">Algo & strategy platform</p>
        </div>
        <div className="col-4 p-3 mt-5 ">
          <img
            src="./media/sensibullLogo.svg"
            className="universe-logo"
            alt="Sensibull"
          />
          <p className="text-small text-muted">Options trading platform</p>
        </div>

        <div className="col-4 p-3  mt-5">
          <img
            src="./media/zerodhaFundhouse.png"
            className="universe-logo"
            alt="Zerodha Fundhouse"
          />
          <p className="text-small text-muted">Assets management</p>
        </div>
        <div className="col-4 p-3  mt-5">
          <img
            src="./media/goldenpiLogo.png"
            className="universe-logo"
            alt="GoldenPi"
          />
          <p className="text-small text-muted">Bonds trading platform</p>
        </div>
        <div className="col-4 p-3 mt-5 ">
          <img
            src="./media/dittoLogo.png"
            className="universe-logo"
            alt="Ditto"
          />
          <p className="text-small text-muted">Insurance</p>
        </div>
        <button
          className="p-2 btn btn-primary fs-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Universe;
