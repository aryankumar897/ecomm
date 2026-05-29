


"use client";

import { useState } from "react";
import { Box } from "@mui/material";
import { Toaster } from "react-hot-toast";

import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import styles from "./categoryTreestyles";

import SortableRow from "./SortableRow";
import { buildTree } from "./treeUtils";
import { handleDeleteCategory, handleAddSubcategory } from "./categoryHandlers";
import { handleDragEndLogic } from "./dragHandlers";

export default function CategoryTree({ categories, onSelectCategory, onRefresh }) {
  const [activeId, setActiveId] = useState(null);
  const [overId, setOverId] = useState(null);
  const [position, setPosition] = useState("inside");
  const [openMap, setOpenMap] = useState({});

  const sensors = useSensors(useSensor(PointerSensor));
  const tree = buildTree(categories);

  const handleEdit = (category) => {
    onSelectCategory(category);
  };

  return (
    <>
      <Toaster position="top-right" />

      <DndContext
        sensors={sensors}
        onDragStart={(e) => setActiveId(e.active.id)}
        onDragOver={(event) => {
          const { over, activatorEvent } = event;
          if (!over) return;

          setOverId(over.id);

          const rect = over.rect;
          const pointerY = activatorEvent.clientY;
          const middle = rect.top + rect.height / 2;

          if (pointerY < middle - 5) setPosition("before");
          else if (pointerY > middle + 5) setPosition("after");
          else setPosition("inside");
        }}
        onDragEnd={(event) => {
          setActiveId(null);
          setOverId(null);

          handleDragEndLogic({
            event,
            categories,
            position,
            onRefresh,
          });
        }}
      >
        <Box sx={styles.wrapper}>
          <SortableContext
            items={tree.map((i) => i._id)}
            strategy={verticalListSortingStrategy}
          >
            {tree.map((item) => (
              <SortableRow
                key={item._id}
                item={item}
                overId={overId}
                position={position}
                openMap={openMap}
                setOpenMap={setOpenMap}
                onEdit={handleEdit}
                onDelete={(cat) =>
                  handleDeleteCategory({
                    category: cat,
                    onRefresh,
                    onSelectCategory,
                  })
                }
                onAddSubcategory={(cat) =>
                  handleAddSubcategory(cat, onSelectCategory)
                }
              />
            ))}
          </SortableContext>
        </Box>

        <DragOverlay>
          {activeId && (
            <Box sx={styles.dragOverlay}>
              {categories.find((d) => d._id === activeId)?.name}
            </Box>
          )}
        </DragOverlay>
      </DndContext>
    </>
  );
}