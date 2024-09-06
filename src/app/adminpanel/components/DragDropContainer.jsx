// components/DragDropContainer.js
import { DragDropContext, Droppable } from "react-beautiful-dnd";
import {
  BannerSkeleton,
  SubBannerSkeleton,
  ScrollerSkeleton,
  RecommendedProductsSkeleton,
  ImageSkeleton
} from "./Skeletons";
import DraggableComponent from './DraggableComponent'

const items = [
  {id:1, item: "banner", content: <BannerSkeleton /> },
  { item: "subBanner", content: <SubBannerSkeleton /> },
  { item: "scroller", content: <ScrollerSkeleton /> },
  { item: "recommendedProducts", content: <RecommendedProductsSkeleton /> },
  { item: "image", content: <ImageSkeleton /> }
];

const onDragEnd = (result) => {
  // Handle the drag-and-drop result here
  const { source, destination } = result;

  if (!destination) {
    return;
  }

  // Update state or handle reordering
};

const DragDropContainer = () => (
  <DragDropContext onDragEnd={onDragEnd}>
    <Droppable droppableId="droppable" direction="vertical">
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.droppableProps}
          style={{ padding: "20px" }}
        >
          {items.map((item, index) => (
            <DraggableComponent key={item.id} item={item} index={index} />
          ))}
          {provided.placeholder}
        </div>
      )}
    </Droppable>
  </DragDropContext>
);

export default DragDropContainer;
