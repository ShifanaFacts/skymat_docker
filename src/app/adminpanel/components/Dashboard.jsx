import React,{useState} from "react";
import styled from "styled-components";
import { Draggable, Droppable } from "react-beautiful-dnd";

const DashboardContainer = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

// Wrapper to apply the outline
const ComponentWrapper = styled.div`
  outline: ${({ isShowOutline }) =>
    isShowOutline ? "2px dashed #000000" : "none"};
  padding: 3px;
  cursor: pointer;
  border: ${({ isSelected }) => (isSelected ? "2px solid #000000" : "none")};
  /* Apply draggable style directly */
  ${({ style }) => style && { ...style }};
`;

const Dashboard = ({
  selectedComponent,
  setSelectDashComponent,
  SelectDashComponent,
  componentProperty,
  showOutline,
}) => {

  const [idd,setIdd]=useState(null)
  const renderComponents = (components) => {
    console.log(components, "components..........");
    return components?.map((selectedComp, index) => {
      const selectedProperties = componentProperty[selectedComp?.Id] || [];
      setIdd(selectedComp?.Id)
      const combinedStyles = selectedProperties?.reduce(
        (acc, style) => ({ ...acc, ...style }),
        {}
      );

      return (
        <Draggable
          key={selectedComp?.Id}
          draggableId={selectedComp?.Id}
          index={index}
        >
          {(provided) => (
            <ComponentWrapper
              ref={provided.innerRef}
              {...provided.draggableProps}
              {...provided.dragHandleProps}
              isSelected={selectedComp?.Id === SelectDashComponent}
              isShowOutline={showOutline}
              style={{ ...combinedStyles, ...provided.draggableProps.style }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectDashComponent(selectedComp?.Id);
              }}
            >
              {React.createElement(selectedComp.component, {
                ...selectedComp.props,
              })}
              {/* {selectedComp.children && selectedComp.children.length > 0 && 
          
              renderComponents(selectedComp.children)
              } */}
               {selectedComp.children && selectedComp.children.length > 0 && (
                <Droppable droppableId={selectedComp?.Id}>
                  {(provided) => (
                    <div ref={provided.innerRef} {...provided.droppableProps}>
                      {renderComponents(selectedComp.children)}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              )}
            </ComponentWrapper>
          )}
        </Draggable>
      );
    });
  };

  return (
    <Droppable droppableId="dashboard" >
      {(provided) => (
        <div ref={provided.innerRef} {...provided.droppableProps}>
          <DashboardContainer onClick={() => setSelectDashComponent(null)}>
            {renderComponents(selectedComponent)}
          </DashboardContainer>
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  );
};

export default Dashboard;
