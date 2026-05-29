













const styles = {
  wrapper: {
    width: "100%",
    maxWidth: "100%",
    border: "1px solid #e0e0e0",
    borderRadius: 2,
    overflow: "hidden",
    bgcolor: "#ffffff",
  },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    py: 1.5,
    borderBottom: "1px solid #f0f0f0",
    transition: "all 0.2s",
    "&:hover": {
      bgcolor: "#f8f9fa",
    },
  },
  child: {
    borderLeft: "2px solid #e0e0e0",
  },
  dragging: {
    opacity: 0.3,
    bgcolor: "#e3f2fd",
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: 1,
    flex: 1,
  },
  dragIcon: {
    cursor: "grab",
    color: "#999",
    "&:active": {
      cursor: "grabbing",
    },
  },
  folderIcon: {
    color: "#ffa000",
    fontSize: 20,
  },
  name: {
    fontSize: "0.95rem",
    fontWeight: 500,
    color: "#333",
  },
  subcategoryBadge: {
    fontSize: "0.7rem",
    color: "#666",
    bgcolor: "#f0f0f0",
    px: 1,
    py: 0.5,
    borderRadius: 1,
    ml: 1,
  },
  actions: {
    display: "flex",
    gap: 0.5,
    mr: 2,
  },
  actionIcon: {
    "&:hover": {
      bgcolor: "#e0e0e0",
    },
  },
  dropLine: {
    height: 2,
    bgcolor: "#1976d2",
    my: 0.5,
  },
  dragOverlay: {
    p: 1.5,
    bgcolor: "#fff",
    border: "1px solid #1976d2",
    borderRadius: 1,
    boxShadow: 3,
    fontSize: "0.9rem",
    fontWeight: 500,
    color: "#1976d2",
  },
};

export default styles;