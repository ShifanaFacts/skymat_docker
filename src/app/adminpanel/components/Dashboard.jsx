import { Box } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import styled from "styled-components";
// 
const DashboardContainer = styled.div`
width:100%;
height:100vh;

`;
// Wrapper to apply the outline
const ComponentWrapper = styled.div`
  outline: 2px dashed rgba(0, 0, 0, 0.5); 
`;
// 
const Dashboard = ({ selectedComponent, componentProps }) => {
    console.log(componentProps,"componentProps")
  if (!selectedComponent) {
    return <Box>Please select a component from the sidebar</Box>;
  }

  const { component: component, subLabel } = selectedComponent;
  // Combine the array of style objects into a single object
  const combinedStyles = componentProps?.reduce((acc, style) => ({
    ...acc,
    ...style
  }), {});
  console.log(combinedStyles,"combinedStyles")

  return (
    <DashboardContainer >
        <ComponentWrapper style={combinedStyles}>
        {React.createElement(component, { ...selectedComponent.props })}
        </ComponentWrapper>
    </DashboardContainer>
  );
};

export default Dashboard;
