"use client";

import { useState } from "react";
import Sidebar from "./components/SideBar";
import Dashboard from "./components/Dashboard";
import PropertyEditor from "./components/ProperyEditor";
import styled from "styled-components";
import {
  Box,
  Stack,
  Flex,
  Grid,
  Container,
  Text,
  Icon,
  Divider,
  Breadcrumb,
  Portal,
  CircularProgress,
} from "@chakra-ui/react";
import {
  FaBox,
  FaLayerGroup,
  FaTh,
  FaWarehouse,
  FaTextHeight,
  FaUserCircle,
  FaMinus,
  FaArrowRight,
  FaRegCircle,
  FaCircleNotch,
} from "react-icons/fa";
// styled compoenent
// Styled components
const LayoutWrapper = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: row;
`;

const SidebarWrapper = styled.div`
  width: 16.66%;
  flex-shrink: 0;
`;

const ContentWrapper = styled.div`
  width: 66.66%;
  flex-grow: 1;
  padding: 10px;
`;

const PropertyWrapper = styled.div`
  width: 16.66%;
  flex-shrink: 0;
  overflow: auto;
`;
// Side Menu Array with Icons
const sideMenuArray = [
  {
    Label: "Layout",
    items: [{ id: 1, subLabel: "Grid", component: Grid, icon: <FaBox /> }],
  },
  {
    Label: "Typography",
    items: [
      { id: 6, subLabel: "Text", component: Text, icon: <FaTextHeight /> },
    ],
  },
  {
    Label: "Custom Components",
    items: [
      { id: 7, subLabel: "Icon", component: Icon, icon: <FaUserCircle /> },
    ],
  },
];

export default function AdminPanel() {
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [componentProps, setComponentProps] = useState([]);
  const [properties, setProperties] = useState([]);

  const handleComponentSelect = (component) => {
    setSelectedComponent(component);
  };

  // Add new property
  const addProperty = () => {
    setProperties([...properties, {}]);
  };
  // Convert properties array to object and notify parent
  const saveProperties = () => {
    setComponentProps(properties);
  };
  return (
    <LayoutWrapper>
      <SidebarWrapper>
        <Sidebar
          onComponentSelect={handleComponentSelect}
          selectedComponent={selectedComponent}
          setComponentProps={setComponentProps}
          sideMenuArray={sideMenuArray}
          setProperties={setProperties}
          properties={properties}
        />
      </SidebarWrapper>
      <ContentWrapper>
        <Dashboard
          selectedComponent={selectedComponent}
          componentProps={componentProps}
        />
      </ContentWrapper>
      <PropertyWrapper>
        { selectedComponent && (
          <PropertyEditor
            addProperty={addProperty}
            properties={properties}
            setProperties={setProperties}
            saveProperties={saveProperties}
            setComponentProps={setComponentProps}
          />
        )}
      </PropertyWrapper>
    </LayoutWrapper>
  );
}
