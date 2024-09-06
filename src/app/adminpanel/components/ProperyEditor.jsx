import React, { useEffect } from "react";
import {
  Box,
  Input,
  Stack,
  IconButton,
  FormControl,
  FormLabel,
  Switch,
} from "@chakra-ui/react";
import { FaPlus, FaSave, FaTrash } from "react-icons/fa";

//
const PropertyEditor = ({
  properties,
  setProperties,
  SelectDashComponent,
  setComponentProperty,
  setShowOutline,
  showOutline,
  componentProperty
}) => {
  // input filed
  const updateProperty = (index, key, value) => {
    const updatedProperties = properties.map((prop, i) =>
      i === index ? { [key]: value } : prop
    );
    setProperties(updatedProperties);
  };
  // remove property
  const removeProperty = (index) => {
    const updatedProperties = properties.filter((item, i) => i !== index);
    setProperties(updatedProperties);
  };
  // Add new property
  const addProperty = () => {
    setProperties([...properties, {}]||[]);
  };
  // Add new property
  const saveProperty = () => {
    setComponentProperty((prev) => ({
      ...prev,
      [SelectDashComponent]: properties,
    }));
  };
  //

  useEffect(() => {
    const selectedComponentProp =componentProperty[SelectDashComponent] 
    setProperties(selectedComponentProp??[])
  }, [SelectDashComponent,componentProperty]);
  //
  console.log(properties,"properties")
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
      <Stack direction="row" spacing={3} display="flex" justifyContent="left">
        <FaPlus onClick={addProperty} style={{ cursor: "pointer" }} />
        <FaSave onClick={saveProperty} style={{ cursor: "pointer" }} />
      </Stack>

      <FormControl display="flex" alignItems="center">
        <FormLabel htmlFor="email-alerts" mb="0">
          Show Outline
        </FormLabel>
        <Switch
          onChange={(e) => setShowOutline(e.target.checked)}
          isChecked={showOutline}
        />
      </FormControl>
    </Stack>
  );
};

export default PropertyEditor;
