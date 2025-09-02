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
import FlexContainer from "@/components/common/FlexContainer";
import BlogsSection from "@/sections/BlogsSection";
import TestimonialSection from "@/sections/TestimonialSection";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";

// constants
const API_BASE_URL = process.env.NEXT_PUBLIC_FEPAI_PATH;
const feAPI_opensection = `${API_BASE_URL}/Page/getopensection`;

const componentMap = {
  "Video Banner": VideoBanner,
  "Home Carousel": HomeCarousel,
  "About Section": AboutSection,
  "Section Headings": SectionHeadings,
  "Gradient Card": GradientCard,
  "Blogs Section": BlogsSection,
  "Testimonial Section": TestimonialSection,
  "Flex Container": FlexContainer,
};

const availableComponents = [
  { id: "1", title: "Video Banner" },
  {
    id: "2",
    title: "Home Carousel",
    props: {
      bannerImages: ["image.jpg", "two.jpg"],
      showCardOnTop: false,
    },
  },
  {
    id: "3",
    title: "About Section",
    props: {
      AboutImage: "",
      AboutContent: "",
      MainText: "",
    },
  },
  {
    id: "4",
    title: "Section Headings",
    props: {
      title: "",
      showBottomBorder: false,
      showTopBorder: true,
      secondTitle: null,
      placeTitle: "start",
    },
  },
  { id: "5", title: "Gradient Card" },
  { id: "6", title: "Blogs Section" },
  { id: "7", title: "Testimonial Section" },
  {
    id: "8",
    title: "Flex Container",
    props: {
      fldir: "column",
      jc: "space-between",
      children: ["Blogs Section", "Testimonial Section"],
    },
  },
];

const AdminPanel = () => {
  const [components, setComponents] = useState([]);
  const [selectedComponent, setSelectedComponent] = useState(null);
  const [updatedProps, setUpdatedProps] = useState({});
  const [newComponentId, setNewComponentId] = useState("");
  const [newItem, setnewItem] = useState("");
  const [btnText, setAddBtnText] = useState("Add");

  useEffect(() => {
    const getLayout = async () => {
      try {
        const homeLayout = await axios.post(
          "/api/open_gate",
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
      await axios.post(
        "/api/open_gate",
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
  console.log(components, "components");
  const moveItem = (fromIndex, toIndex) => {
    const updatedComponents = [...components];
    const [movedItem] = updatedComponents.splice(fromIndex, 1);
    updatedComponents.splice(toIndex, 0, movedItem);
    setComponents(updatedComponents);
  };

  const isEmpty = (obj) => Object.keys(obj).length === 0;

  const handlePropChange = (e) => {
    const { name, type, value, checked } = e.target;
    setUpdatedProps({
      ...updatedProps,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const applyPropsToComponent = () => {
    setComponents(
      components?.map((comp) =>
        comp.id === selectedComponent.id
          ? { ...comp, props: { ...comp.props, ...updatedProps } }
          : comp
      )
    );
    setSelectedComponent(null);
    setUpdatedProps({});
    setAddBtnText("Add");
    setnewItem("");
  };

  const handleDeleteClick = (Arr, i) => {
    Arr.splice(i, 1);
    setUpdatedProps({
      ...updatedProps,
      bannerImages: Arr,
    });
  };

  const addNewItem = (img, propKey, Arr) => {
    setUpdatedProps({
      ...updatedProps,
      [propKey]: [...Arr, img],
    });

    setAddBtnText("Success! Click apply changes to see the effect");
  };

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
      return (
        <div style={{ marginBottom: "20px" }}>
          {propValue?.map((value, index) => {
            return (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  overflowX: "scroll",
                }}
              >
                <button
                  onClick={() => {
                    handleDeleteClick(propValue, index);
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
              value={newItem}
              onChange={(e) => setnewItem(e.target.value)}
              placeholder={`Add new ${propKey}`}
              style={{ marginRight: "10px", padding: "10px" }}
            />
            <button
              onClick={() => {
                addNewItem(newItem, propKey, propValue);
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

  const addNewComponentBelow = (index) => {
    if (newComponentId) {
      const newComponentData = availableComponents?.find(
        (comp) => comp.title === newComponentId
      );

      const newComponent = {
        id: uuidv4(),
        componentid: components[index]?.id,
        component: newComponentId,
        props: newComponentData?.props ?? {},
        title: newComponentData.title,
      };

      const updatedComponents = [...components];
      updatedComponents.splice(index + 1, 0, newComponent);
      console.log(updatedComponents, "updatedComponents..........");
      setComponents(updatedComponents);

      // Reset after adding the component
      setNewComponentId("");
    }
  };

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
              {Object.entries(selectedComponent.props).map(
                ([propKey, propValue]) => renderInput(propKey, propValue)
              )}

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

          <VStack spacing={2} flex={1} align="stretch">
            {components?.map((comp, index) => (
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
