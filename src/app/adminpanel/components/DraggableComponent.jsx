import { Draggable } from "react-beautiful-dnd";
import { Box } from "@chakra-ui/react";

 const  DraggableComponent = ({ item, index }) => (
  <Draggable draggableId={item.id} index={index}>
    {(provided) => (
      <Box
        ref={provided.innerRef}
        {...provided.draggableProps}
        {...provided.dragHandleProps}
        p={4}
        mb={4}
        bg="gray.100"
        borderRadius="md"
        boxShadow="md"
      >
        {item.content}
      </Box>
    )}
  </Draggable>)
export default DraggableComponent