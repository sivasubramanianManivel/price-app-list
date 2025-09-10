"use client";

import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import Link from "next/link";
import Image from "next/image";

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // ✅ Nav links
  const navLinks = [
    { title: "Home", path: "/" },
    { title: "About Us", path: "/about" },
    { title: "PriceList", path: "/pricelist" },
    { title: "Contact", path: "/contact" },
  ];

  return (
    <>
      <AppBar position="sticky" sx={{ backgroundColor: "#FFFFFF", top: 0 }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          {/* Logo + Name */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <img
              src="/images/smt logo.jpg"
              alt="Logo"
              style={{ height: 50, borderRadius: "50%" }}
            />
            <Typography sx={{ color: "#000000", fontWeight: 700, fontSize: 20 }}>
              SMT TRADERS
            </Typography>
          </Box>

          {/* Desktop Nav Links */}
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
            {navLinks.map((link) => (
              <Button
                key={link.title}
                component={Link}
                href={link.path}
                sx={{ color: "#0000FF", padding: "3px 8px" }}
              >
                {link.title}
              </Button>
            ))}
          </Box>

          {/* Mobile Menu Icon */}
          <IconButton
            sx={{ display: { xs: "flex", md: "none" }, color: "#000000" }}
            onClick={handleDrawerToggle}
          >
            <MenuIcon />
          </IconButton>

          {/* Right-side gif */}
          <Box sx={{ display: "flex", gap: 3 }}>
            <Image
              src="/images/fancy.gif"
              alt="Shop Logo"
              width={50}
              height={50}
              style={{ borderRadius: "10%" }}
            />
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{ display: { xs: "block", md: "none" } }}
      >
        <Box sx={{ width: 200 }}>
          <List>
            {navLinks.map((link) => (
              <ListItem
                button
                key={link.title}
                component={Link}
                href={link.path}
                onClick={handleDrawerToggle}
              >
                <ListItemText primary={link.title} />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default Header;
