'use client'
import React from 'react';
import { useDrag, useDrop } from 'react-dnd';

const DraggableComponent = ({ id, index, moveItem, children }) => {
  const [, ref] = useDrag({
    type: 'COMPONENT',
    item: { id, index },
  });

  const [, drop] = useDrop({
    accept: 'COMPONENT',
    hover: (item) => {
      if (item.index !== index) {
        moveItem(item.index, index);
        item.index = index;
      }
    },
  });

  return (
    <div
      ref={(node) => ref(drop(node))}
      style={{
        border: '1px solid #ddd',
        borderRadius: '4px',
        padding: '8px',
        marginBottom: '8px',
        backgroundColor: '#fff',
        cursor: 'move',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      {children}
    </div>
  );
};

export default DraggableComponent;
