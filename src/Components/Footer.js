"use client";

import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";

const Footer = () => {
  const [showFooter, setShowFooter] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const threshold = 100; // px from bottom
      const windowHeight = window.innerHeight;
      if (e.clientY > windowHeight - threshold) {
        setShowFooter(true);
      } else {
        setShowFooter(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <Box
      component="footer"
      bgcolor="#212121"
      color="#eee"
      py={2}
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        zIndex: 1000,
        textAlign: "center",
        transform: showFooter ? "translateY(0)" : "translateY(100%)",
        transition: "transform 0.3s ease-in-out",
      }}
    >
      <Typography variant="body2">
        © {new Date().getFullYear()} SMT TRADERS. All Rights Reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
