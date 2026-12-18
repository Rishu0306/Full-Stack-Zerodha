import React from "react";
import Hero from "./Hero";

import Footer from "../Footer";
import Navbar from "../Navbar";
import OpenAccount from "../OpenAccount";
import CreateTicket from "./CreateTicket";

function SupportPage() {
  return (
    <h1>
      <Hero />

      <CreateTicket />
    </h1>
  );
}

export default SupportPage;
