"use client";

import { useState } from "react";
import Sidebar from "./components/SideBar";
import Dashboard from "./components/Dashboard";
import PropertyEditor from "./components/ProperyEditor";
import styled from "styled-components";
import { v4 as uuidv4 } from "uuid";
import { Grid, Text, Icon } from "@chakra-ui/react";
import { FaBox, FaTextHeight, FaUserCircle } from "react-icons/fa";
import { DragDropContext, Droppable } from "react-beautiful-dnd";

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
    items: [
      { componentId: 1, subLabel: "Grid", component: Grid, icon: <FaBox /> },
    ],
  },
  {
    Label: "Typography",
    items: [
      {
        componentId: 6,
        subLabel: "Text",
        component: Text,
        icon: <FaTextHeight />,
      },
    ],
  },
  {
    Label: "Custom Components",
    items: [
      {
        componentId: 7,
        subLabel: "Icon",
        component: Icon,
        icon: <FaUserCircle />,
      },
    ],
  },
];

export default function AdminPanel() {
  const [selectedComponent, setSelectedComponent] = useState([]);
  const [properties, setProperties] = useState([]);
  const [componentProperty, setComponentProperty] = useState([]);
  const [SelectDashComponent, setSelectDashComponent] = useState(null);
  const [showOutline, setShowOutline] = useState(true);

  // Add component to dashboard
  const addComponentToDashboard = (component) => {
    setSelectedComponent((prevComponents) => {
      const newComponents = [...prevComponents];

      if (SelectDashComponent === null) {
        return [...newComponents, { ...component, children: [], Id: uuidv4() }];
      } else {
        const addChild = (components) => {
          return components.map((comp) => {
            if (comp.Id === SelectDashComponent) {
              return {
                ...comp,
                children: [
                  ...(comp.children || []),
                  { ...component, children: [], Id: uuidv4() },
                ],
              };
            }

            // Check children if present
            if (comp.children) {
              return {
                ...comp,
                children: addChild(comp.children),
              };
            }

            return comp;
          });
        };

        return addChild(newComponents);
      }
    });
  };



// Drag and drop handler
const onDragEnd = (result) => {
  const { source, destination } = result;
  console.log(result,"")
  if (!destination) return;
  const movedComponent = selectedComponent[source.index];
  const updatedComponents = Array.from(selectedComponent);
  updatedComponents.splice(source.index, 1);
  updatedComponents.splice(destination.index, 0, movedComponent);
  setSelectedComponent(updatedComponents);
};

// const onDragEnd = (result) => {
//   const { source, destination } = result;
// console.log(result,"")
   // If there's no destination, return early
//   if (!destination) return;

  // Helper function to reorder components within a list
//  const reorder = (list, startIndex, endIndex) => {
//     const result = Array.from(list);
//     const [removed] = result.splice(startIndex, 1);
//     result.splice(endIndex, 0, removed);
//     return result;
//   };

   // Helper function to find and update the component with a specific ID
//   const updateComponentChildren = (components, id, sourceIndex, destinationIndex) => {
//     return components.map(comp => {
//       if (comp.Id === id) {
//         return {
//           ...comp,
//           children: reorder(comp.children, sourceIndex, destinationIndex)
//         };
//       }

      // Recursively search for the component in children
//       if (comp.children) {
//         return {
//           ...comp,
//           children: updateComponentChildren(comp.children, id, sourceIndex, destinationIndex)
//         };
//       }

//       return comp;
//     });
//   };

//   const { droppableId: sourceId, index: sourceIndex } = source;
//   const { droppableId: destinationId, index: destinationIndex } = destination;

  // Handle drag-and-drop within the same droppableId (e.g., swapping children within a selected component)
//   if (sourceId === destinationId) {
//     setSelectedComponent(prevComponents => {
//       return updateComponentChildren(prevComponents, sourceId, sourceIndex, destinationIndex);
//     });
//   } else {
//     console.log("Dragging between different components is not supported.");
//   }
// };



  return (
    <LayoutWrapper>
      <SidebarWrapper>
        <Sidebar
          sideMenuArray={sideMenuArray}
          addComponentToDashboard={addComponentToDashboard}
        />
      </SidebarWrapper>
      <ContentWrapper>
      <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="dashboard"  >
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
              >
                <Dashboard
                  selectedComponent={selectedComponent}
                  properties={properties}
                  setSelectDashComponent={setSelectDashComponent}
                  SelectDashComponent={SelectDashComponent}
                  componentProperty={componentProperty}
                  showOutline={showOutline}
                />
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </ContentWrapper>
      <PropertyWrapper>
        {selectedComponent.length > 0 && (
          <PropertyEditor
            properties={properties}
            setProperties={setProperties}
            SelectDashComponent={SelectDashComponent}
            setComponentProperty={setComponentProperty}
            setShowOutline={setShowOutline}
            showOutline={showOutline}
            componentProperty={componentProperty}
          />
        )}
      </PropertyWrapper>
    </LayoutWrapper>
  );
}
