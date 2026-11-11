import React from "react";
import styled from "styled-components";

const StyledBackground = styled.div`
  width: 1440px;
  height: 1024px;
  position: relative;
  overflow: hidden;
  background-image: img/colorbackground.png`;

export const Background = () => {
  return (
    <StyledBackground />
  );
};