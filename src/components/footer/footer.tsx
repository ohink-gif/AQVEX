import { Box } from "@mui/material";
import { Wrapper, Content, Title, MadeInUkraineWrapper } from "./styled";

import QIcon from "../../assets/images/q.png";
import ApplePay from "../../assets/images/apple-pay.png";
import GooglePay from "../../assets/images/google-pay.png";
import MassterCard from "../../assets/images/mastercard.png";
import Visa from "../../assets/images/visa.png";
import MadeInUkraine from "../../assets/images/made-in-ukraine.png";

const Footer = () => {
  return (
    <Wrapper>
      <Content>
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          gap="8px"
          flexWrap="wrap"
        >
          <img src={QIcon} alt="Q" />
          <MadeInUkraineWrapper>
            <img src={MadeInUkraine} alt="Made in Ukraine" />
          </MadeInUkraineWrapper>
          <Title variant="h3">AQVEX © 2026 | Все права защищены</Title>
        </Box>
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          gap="22px"
          flexWrap="wrap"
        >
            <img src={MassterCard} alt="MasterCard" />
            <img src={Visa} alt="Visa" />
            <img src={ApplePay} alt="Apple Pay" />
            <img src={GooglePay} alt="Google Pay" />
        </Box>
      </Content>
    </Wrapper>
  );
};

export default Footer;
