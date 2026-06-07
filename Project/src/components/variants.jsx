export const deleteBtnVariant = {
  hidden: { opacity: 0, scale: 0.8 },

  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.2 }
  },

  hover: { 
    scale: 1.1,
    backgroundColor: "#ef4444",
    transition: { duration: 0.15 }
  },

  tap: { 
    scale: 0.9
  }
}

export const cardVariant = {
  hidden: { opacity: 0, y: 20 },

  visible: { 
    opacity: 1, 
    y: 0 
  },

  exit: {
    opacity: 0,
    x: 100,
    transition: { duration: 0.3 }
  }
}