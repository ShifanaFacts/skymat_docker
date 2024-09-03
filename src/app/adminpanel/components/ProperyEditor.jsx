import React from "react";
import { Box, Input, Stack, IconButton } from "@chakra-ui/react";
import { FaPlus, FaSave, FaTrash } from "react-icons/fa";

// 
const PropertyEditor = ({  properties, setProperties,setComponentProps }) => {
  console.log("Rendering PropertyEditor with properties:", properties);

  const updateProperty = (index, key, value) => {
    const updatedProperties = properties.map((prop, i) =>
      i === index ? { [key]: value } : prop
    );
    setProperties(updatedProperties);
  };

  const removeProperty = (index) => {
    const updatedProperties = properties.filter((item, i) => i !== index);
    setProperties(updatedProperties);
    saveProperties();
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
      <Stack spacing={3} padding="2rem 1px">
        {properties &&
          properties.map((prop, index) => (
            <Stack key={index} direction="row" spacing={2} align="center">
              <Input
                value={Object.keys(prop)[0] || ""}
                onChange={(e) =>
                  updateProperty(
                    index,
                    e.target.value,
                    Object.values(prop)[0] || ""
                  )
                }
                placeholder="Property"
                size="sm"
              />
              <Input
                value={Object.values(prop)[0] || ""}
                onChange={(e) =>
                  updateProperty(
                    index,
                    Object.keys(prop)[0] || "",
                    e.target.value
                  )
                }
                placeholder="Value"
                size="sm"
              />
              <IconButton
                icon={<FaTrash />}
                onClick={() => removeProperty(index)}
                aria-label="Remove Property"
                size="sm"
              />
            </Stack>
          ))}
        <Stack
          direction="row"
          spacing={3}
          display="flex"
          justifyContent="left"
        >
          <FaPlus onClick={addProperty} style={{ cursor: "pointer" }} />
          <FaSave onClick={saveProperties} style={{ cursor: "pointer" }} />
        </Stack>
      </Stack>
  );
};

export default PropertyEditor;
