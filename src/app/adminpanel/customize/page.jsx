"use client";
import React, { useEffect, useState } from "react";
import {
  Button,
  VStack,
  Text,
  HStack,
  Checkbox,
  Box,
  Select,
  Input,
} from "@chakra-ui/react";
import DraggableComponent from "./DraggableComponent";
import VideoBanner from "@/components/common/Video";
import HomeCarousel from "@/components/common/HomeCarousel";
import AboutSection from "@/sections/HomeAbout";
import SectionHeadings from "@/components/common/SectionHeadings";
import GradientCard from "@/components/common/NewProductsCard";
import BlogsSection from "@/sections/BlogsSection";
import TestimonialSection from "@/sections/TestimonialSection";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import axios from "axios";
import { MdDelete } from "react-icons/md";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

// Mapping component IDs to actual components
const componentMap = {
  "Video Banner": VideoBanner,
  "Home Carousel": HomeCarousel,
  "About Section": AboutSection,
  "Section Headings": SectionHeadings,
  "Gradient Card": GradientCard,
  "Blogs Section": BlogsSection,
  "Testimonial Section": TestimonialSection,
};

// List of available components for adding
const availableComponents = [
  { id: "1", title: "Video Banner" },
  { id: "2", title: "Home Carousel" },
  { id: "3", title: "About Section" },
  {
    id: "4",
    title: "Section Headings",
    props: {
      title: "",
      showBBs: false,
      showBT: true,
      secondTitle: null,
      jc: "start",
    },
  },
  { id: "5", title: "Gradient Card" },
  { id: "6", title: "Blogs Section" },
  { id: "7", title: "Testimonial Section" },
];

const AdminPanel = () => {
  const [components, setComponents] = useState([]);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [updatedProps, setUpdatedProps] = useState({});
  const [newComponentId, setNewComponentId] = useState("");
  const [newBannerImage, setNewBannerImage] = useState("");
  const [btnText, setAddBtnText] = useState("Add Image");

  useEffect(() => {
    const getLayout = async () => {
      try {
        const homeLayout = await axios.post(
          feAPI_opensection,
          {
            containerId: ["GetLayout"],
            layoutName: "homepage",
          },
          {
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        if (homeLayout?.data?.[0]?.data.customlayout?.[0]?.layoutData) {
          const layoutData = JSON.parse(
            homeLayout?.data?.[0]?.data.customlayout?.[0]?.layoutData
          );

          console.log(layoutData, "layoutData");
          setComponents(layoutData);
        }
      } catch (err) {
        console.error("Error fetching layout: ", err);
      }
    };

    getLayout();
  }, []);

  const saveLayoutData = async () => {
    try {
      // const updatedLayoutData = JSON.stringify(components);
      await axios.post(
        feAPI_opensection,
        {
          containerId: ["CustomLayout"],
          layoutName: "homepage",
          layoutData: components,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      alert("Layout saved successfully!");
    } catch (err) {
      console.error("Error saving layout: ", err);
    }
  };

  // Move component within the list
  const moveItem = (fromIndex, toIndex) => {
    const updatedComponents = [...components];
    const [movedItem] = updatedComponents.splice(fromIndex, 1);
    updatedComponents.splice(toIndex, 0, movedItem);
    setComponents(updatedComponents);
  };

  // Helper function
  const isEmpty = (obj) => Object.keys(obj).length === 0;

  // Handle prop changes for the selected component
  const handlePropChange = (e) => {
    const { name, type, value, checked } = e.target;
    setUpdatedProps({
      ...updatedProps,
      [name]: type === "checkbox" ? checked : value,
    });
  };
  // Apply updated props to the selected component
  const applyPropsToComponent = () => {
    setComponents(
      components.map((comp) =>
        comp.id === selectedComponent.id
          ? { ...comp, props: { ...comp.props, ...updatedProps } }
          : comp
      )
    );
    setSelectedComponent(null);
    setUpdatedProps({});
    setAddBtnText('Add Image')
    setNewBannerImage("")
  };

  const handleDeleteClick = (Arr, i) => {
    Arr.splice(i, 1);
    setUpdatedProps({
      ...updatedProps,
      bannerImages: Arr
    })
  };


  const addNewBannerImage = (img, Arr) => {
    setUpdatedProps({
      ...updatedProps,
      bannerImages: [...Arr, img]
    })

    setAddBtnText('Success! Click apply changes to see the effect')
  }

  // /////////////////////////////////////
  const renderInput = (propKey, propValue) => {
    if (typeof propValue === "boolean") {
      return (
        <Checkbox
          sx={{
            background: "#fff",
            padding: "10px",
            borderRadius: "5px",
          }}
          key={propKey}
          name={propKey}
          isChecked={updatedProps[propKey] || propValue}
          onChange={handlePropChange}
        >
          {propKey}
        </Checkbox>
      );
    }

    if (typeof propValue === "string") {
      return (
        <Input
          key={propKey}
          name={propKey}
          placeholder={`Set ${propKey}`}
          value={updatedProps[propKey] || propValue || ""}
          onChange={handlePropChange}
          style={{
            background: "#fff",
          }}
        />
      );
    }

    if (propValue === null) {
      return (
        <Input
          key={propKey}
          name={propKey}
          placeholder={`Set ${propKey}`}
          value={updatedProps[propKey] || ""}
          onChange={handlePropChange}
          style={{
            background: "#fff",
          }}
        />
      );
    }

    if (Array.isArray(propValue)) {
      console.log(propValue,updatedProps,'propsvalue')
      // Example for handling arrays, if necessar

      return (
        <div style={{ marginBottom: "20px" }}>
          {/* Dropdown for selecting existing values */}

          {propValue?.map((value, index) => {
            return (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  overflowX: "scroll"
                }}
              >
                <button
                  onClick={() => {
                    handleDeleteClick(propValue, index)
                  }}
                  style={{
                    borderRadius: "3px",
                    color: "#fff",
                    width: "fit-content",
                    padding: "5px",
                    background: "red",
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
                <div
                  style={{
                    border: "1px solid black",
                    background: "#fff",
                    maxWidth: "auto",
                    padding: "5px",
                    fontSize: "10px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    marginBottom: "5px",
                  }}
                  key={index}
                >
                  {value}
                </div>

              </div>
            );
          })}

          {/* Input field to add a new value */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              flexDirection: "column",
              marginTop: "10px",
            }}
          >
            <input
              type="text"
              value={newBannerImage}
              onChange={(e) => setNewBannerImage(e.target.value)}
              placeholder={`Add new ${propKey}`}
              style={{ marginRight: "10px", padding: "10px" }}
            />
            <button

              onClick={() => {
                addNewBannerImage(newBannerImage, propValue)
              }}
              style={{
                background: "#0070f3",
                color: "#fff",
                padding: "10px 20px",
                borderRadius: "5px",
                width: "fit-content",
              }}
            >
              {btnText}
            </button>
          </div>
        </div>
      );
    }

    // Default case
    return (
      <Input
        key={propKey}
        name={propKey}
        placeholder={`Set ${propKey}`}
        value={updatedProps[propKey] || ""}
        onChange={handlePropChange}
        style={{
          background: "#fff",
        }}
      />
    );
  };
  /////////////////////////////////////////

  // Add a new component below the clicked component
  const addNewComponentBelow = (index) => {
    if (newComponentId) {
      const newComponentData = availableComponents.find(
        (comp) => comp.title === newComponentId
      );

      const newComponent = {
        id: newComponentData.id,
        component: componentMap[newComponentData.id],
        props: newComponentData?.props ?? {},
        title: newComponentData.title,
      };

      const updatedComponents = [...components];
      updatedComponents.splice(index + 1, 0, newComponent);
      setComponents(updatedComponents);

      // Reset after adding the component
      setNewComponentId("");
    }
  };

  // Delete a component
  const deleteComponent = (id) => {
    const updatedComponents = components.filter((comp) => comp.id !== id);
    setComponents(updatedComponents);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <HStack h="100vh" spacing={0} align="stretch">
        {/* Sidebar for customizing props */}
        <Box
          w="300px"
          p={4}
          bg="gray.200"
          boxShadow="xl"
          h="full"
          overflowY="auto"
        >
          <Text fontSize="xl" mb={4} fontWeight="bold">
            Customize Component
          </Text>
          {selectedComponent && (
            <VStack spacing={4} align="stretch">
              <Text>
                <span style={{ color: "#3182ce", fontWeight: "600" }}>
                  Component:
                </span>{" "}
                <span style={{ fontWeight: "600" }}>
                  {" "}
                  {selectedComponent.title}
                </span>
              </Text>
              {/* Dynamically show inputs for props */}
              {Object.entries(
                selectedComponent.props
              ).map(([propKey, propValue]) => renderInput(propKey, propValue))}

              <Button colorScheme="blue" onClick={applyPropsToComponent}>
                Apply Changes
              </Button>
            </VStack>
          )}
          {!selectedComponent && (
            <Text style={{ fontSize: "12px", color: "black" }}>
              Click edit properties to edit the properties of a component
            </Text>
          )}
        </Box>

        {/* Main content area */}
        <VStack
          spacing={4}
          p={2}
          h="full"
          align="stretch"
          flex={1}
          overflowY="auto"
          bg="gray.50"
          style={{ boxSizing: "border-box" }}
        >
          <Text fontSize="lg" fontWeight="bold" textAlign="center">
            DRAG AND DROP TO RE-ORDER THE ELEMENTS
          </Text>

          {/* Render components */}
          <VStack spacing={2} flex={1} align="stretch">
            {components.map((comp, index) => (
              <>
                <DraggableComponent
                  key={comp.id}
                  id={comp.id}
                  index={index}
                  moveItem={moveItem}
                >
                  <div
                    style={{
                      padding: "60px",
                      height: "fit-content",
                      overflowY: "scroll",
                      width: "100%",
                    }}
                  >
                    {comp.props
                      ? React.createElement(
                        componentMap[comp.title],
                        comp.props
                      )
                      : React.createElement(componentMap[comp.title])}

                    {/* {isEmpty(comp.props) === false && ( */}
                    <Button
                      sx={{
                        marginTop: "10px",
                      }}
                      colorScheme="green"
                      onClick={() => {
                        setSelectedComponent(comp);
                        setUpdatedProps(comp.props);
                      }}
                    >
                      Edit Properties
                    </Button>
                    {/* )} */}
                  </div>
                </DraggableComponent>

                <HStack justify="flex-end" spacing={4} padding={"10px"}>
                  <Button
                    colorScheme="red"
                    padding={"10px 20px"}
                    width={"300px"}
                    onClick={() => deleteComponent(comp.id)}
                  >
                    Delete Component
                  </Button>
                  <Select
                    placeholder="Add a new component"
                    value={newComponentId}
                    onChange={(e) => setNewComponentId(e.target.value)}
                  >
                    {availableComponents.map((comp) => (
                      <option key={comp.id} value={comp.title}>
                        {comp.title}
                      </option>
                    ))}
                  </Select>
                  <Button
                    padding={"10px 20px"}
                    width={"300px"}
                    colorScheme="blue"
                    onClick={() => addNewComponentBelow(index)}
                    disabled={!newComponentId}
                  >
                    Add Below
                  </Button>
                </HStack>
              </>
            ))}
          </VStack>

          {/* Save changes */}
          <Button
            style={{
              padding: "30px 20px",
              position: "sticky",
              bottom: "0px",
              zIndex: "10000",
            }}
            colorScheme="blue"
            onClick={saveLayoutData}
          >
            SAVE CHANGES
          </Button>
        </VStack>
      </HStack>
    </DndProvider>
  );
};

export default AdminPanel;
