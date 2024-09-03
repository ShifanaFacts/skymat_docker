import styled from "styled-components";
import { Box, Input, Stack, IconButton, Text } from "@chakra-ui/react";
import React, { useState } from "react";
import { FaPlus, FaSave, FaTrash } from "react-icons/fa";

// Styled Components
const SidebarWrapper = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  color: #000000;
  height: 100vh;
  top: 0;
  left: 0;
  background-color: rgba(255, 255, 255, 0.8);
  border-right: 1px solid rgba(0, 0, 0, 0.1);
  box-shadow: 2px 0 5px rgba(0, 0, 0, 0.1);
  overflow: auto;
  scrollbar-width: none;
`;

const SidebarItem = styled.div`
  margin: 15px 0;
  cursor: pointer;
  padding: 2px 3px;
  border-radius: 5px;
  font-size: 1.2em;
  font-weight: 600;
  text-decoration: underline;
`;

const SidebarSubItem = styled.div`
  display: flex;
  flex-direction: row;
  gap: 10px;
  margin: 15px 0;
  cursor: pointer;
  padding: 2px 3px;
  border-radius: 5px;
  width: 100%;
  justify-content: space-between;
`;

// Component
const Sidebar = ({
  onComponentSelect,
  sideMenuArray,
  setProperties,
  properties,
}) => {
  // Add new property
  const addSingleProperty = () => {
    properties?.pop();
    setProperties([...properties, {}]);
  };
  const addComponent = (item) => {
  };

  // Delete a component
  const deleteComponent = (id) => {
  };
  return (
    <SidebarWrapper>
      {sideMenuArray &&
        sideMenuArray?.map((layout) => (
          <div key={layout.Label}>
            <SidebarItem>{layout.Label}</SidebarItem>
            {layout.items.map((item) => (
              <>
                <SidebarSubItem
                  key={item.id}
                  onClick={() => {
                    onComponentSelect(item);
                    {
                      addSingleProperty;
                    }
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <Text>{item.icon}</Text>
                    <Text>{item.subLabel}</Text>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      alignItems: "center",
                      gap: "5px",
                    }}
                  >
                    <FaPlus onClick={() => addComponent(item)} />
                    <FaTrash onClick={() => deleteComponent(item.id)} />
                  </div>
                </SidebarSubItem>
              </>
            ))}
          </div>
        ))}
    </SidebarWrapper>
  );
};

export default Sidebar;
