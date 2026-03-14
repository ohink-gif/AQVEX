import React from "react";
import { AppBar, Toolbar } from "./styled";
import Logo from "../../assets/images/logo.png";

const Header: React.FC = () => {
  return (
    <AppBar position="fixed">
      <Toolbar>
          <img src={Logo} alt="Logo" />
      </Toolbar>
    </AppBar>
  );
};

export default Header;
