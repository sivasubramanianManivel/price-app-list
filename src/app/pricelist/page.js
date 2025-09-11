"use client";

import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  TextField,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Box,
  useMediaQuery,
  Snackbar,
  Alert,
  Typography,
  Card,
  CardContent,
  Divider,
} from "@mui/material";
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import PhoneIcon from "@mui/icons-material/Phone";

// Tamil Nadu districts for dropdown
const tamilNaduDistricts = [
  "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore",
  "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kanchipuram",
  "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai",
  "Nagapattinam", "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai",
  "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi",
  "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli",
  "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur",
  "Vellore", "Viluppuram", "Virudhunagar"
];

// --- STATIC PRODUCTS ARRAY ---
const kidsNoveltyNames = [
  "Magic Boom Beast", "Magic Boom Teen Titan", "Magic Hypersonic", "7'' Rainbow",
  "Festivity Glitter", "Shooting Rider(12 star)", "Candle War Silver", "Music Hits",
  "Chiikoo & Bonity", "RK-47 Gun", "Colour Smoke Peacock", "Colour Smoke Candle",
  "Mick Stick", "VIOLET MARIX", "BINGO-Mix", "EMU EGG", "Musical Rocket",
  "Bada Peacock", "Lollipop", "90 Watty", "4*4 wheel", "Water Falls", "Dora",
  "Mini Pearl", "Tim Tim", "Ko Ko", "Gift Pack", "Digital war cone (cracker)",
  "2 color (Super Deleuxe)", "Mega Siren (3pcs)", "ButterFly (10 pcs)",
  "Tricolor Fountain(5pcs)", "Bus Fountain", "Guitar Tone", "Mini Peacock",
  "Candle Photo Flash", "Hanuman Gada"
];

const kidsNoveltyRates = [
  130, 160, 160, 160, 130, 140, 120, 130, 250, 300, 220, 180, 380, 430, 390,
  140, 150, 330, 200, 170, 180, 190, 190, 200, 220, 240, 770, 260, 260, 250,
  80, 200, 200, 220, 140, 140, 160, 560
];

const kidsNoveltyDiscounts = [
  520, 640, 640, 640, 520, 480, 520, 1000, 1200, 880, 720, 1520, 1720, 1560, 560, 600, 1320, 800, 680, 720, 760, 760, 800, 880, 960, 3080, 1040, 1040, 1060, 320, 800, 800, 880, 560, 560
]

const sparklerNames = [
  "10cm Electric Sparklers", "10cm Colour Sparklers", "10cm Green Sparklers",
  "10cm Red Sparklers", "15cm Electric Sparklers", "15cm Colour Sparklers",
  "15cm Red Sparklers", "15cm Electric Sparklers", "30cm Electric Sparklers",
  "30cm Colour Sparklers", "30cm Red Sparklers", "30cm Electric Sparklers",
  "50cm Electric Sparklers", "50cm Colour Sparklers", "ROTATING Sparklers"
];

const sparklerRates = [
  15, 16, 17, 20, 35, 37, 39, 47, 35, 37, 39, 47, 145, 160, 195
];

const sparklerDiscounts = [
  60, 64, 68, 80, 140, 148, 156, 188, 140, 148, 156, 188, 580, 640, 780
]

const products = [
  // --- ONE SOUND CRACKERS (6 rows) ---
  { id: 1, category: "ONE SOUND CRACKERS", name: "3''1/2 LAKSHMI CRACKERS", content: "1 Pkt", rate: 10, seventyFivePercent: "40" },
  { id: 2, category: "ONE SOUND CRACKERS", name: "2''3/4 KURUVI", content: "1 Pkt", rate: 7, seventyFivePercent: "28" },
  { id: 3, category: "ONE SOUND CRACKERS", name: "4''1/2 LAKSHMI CRACKERS", content: "1 Pkt", rate: 14, seventyFivePercent: "56" },
  { id: 4, category: "ONE SOUND CRACKERS", name: "GOLD LAKSHMI", content: "1 Pkt", rate: 28, seventyFivePercent: "112" },
  { id: 5, category: "ONE SOUND CRACKERS", name: "5''LAKSHMI", content: "1 Pkt", rate: 40, seventyFivePercent: "160" },
  { id: 6, category: "ONE SOUND CRACKERS", name: "5''LAKSHMI (20 PLY)", content: "10 pcs", rate: 70, seventyFivePercent: "280" },

  // --- PAPER BOMB (3 rows) ---
  { id: 7, category: "PAPER BOMB", name: " 1/4 KG Paper Bomb", content: "1 Box", rate: 35, seventyFivePercent: "140" },
  { id: 8, category: "PAPER BOMB", name: "1/2 KG Paper Bomb", content: "1 Box", rate: 70, seventyFivePercent: "280" },
  { id: 9, category: "PAPER BOMB", name: "1 KG Paper Bomb", content: "1 Box", rate: 140, seventyFivePercent: "560" },

  // --- BIJILI CRACKERS (2 rows) ---
  { id: 10, category: "BIJILI CRACKERS", name: " RED Bijili (100PCS)", content: "1 Pkt", rate: 35, seventyFivePercent: "140" },
  { id: 11, category: "BIJILI CRACKERS", name: " STRIPED Bijili ", content: "1 Pkt", rate: 39, seventyFivePercent: "156" },

  // --- GIANT AND DELUXE CRACKERS (5 rows) ---
  { id: 12, category: "GIANT AND DELUXE CRACKERS", name: "28 GIANT", content: "1 Pkt", rate: 24, seventyFivePercent: "96" },
  { id: 13, category: "GIANT AND DELUXE CRACKERS", name: "56 GIANT", content: "1 Pkt", rate: 48, seventyFivePercent: "102" },
  { id: 14, category: "GIANT AND DELUXE CRACKERS", name: "24 DELUXE", content: "1 Pkt", rate: 45, seventyFivePercent: "130" },
  { id: 15, category: "GIANT AND DELUXE CRACKERS", name: "50 Deluxe ", content: "1 Pkt", rate: 110, seventyFivePercent: "440" },
  { id: 16, category: "GIANT AND DELUXE CRACKERS", name: " 100 Deluxe", content: "1 Pkt", rate: 220, seventyFivePercent: "880" },

  // --- GARLAND CRACKERS (6 rows) ---
  { id: 17, category: "GARLAND CRACKERS", name: "100 WALA", content: "1 Pkt", rate: 48, seventyFivePercent: "160" },
  { id: 18, category: "GARLAND CRACKERS", name: "200 WALA", content: "1 Pkt", rate: 80, seventyFivePercent: "320" },
  { id: 19, category: "GARLAND CRACKERS", name: "1K DIGITAL", content: "1 Box", rate: 135, seventyFivePercent: "540" },
  { id: 20, category: "GARLAND CRACKERS", name: "2K DIGITAL", content: "1 Box", rate: 270, seventyFivePercent: "1080" },
  { id: 21, category: "GARLAND CRACKERS", name: "5K DIGITAL", content: "1 Box", rate: 675, seventyFivePercent: "2300" },
  { id: 22, category: "GARLAND CRACKERS", name: "10K DIGITAL", content: "1 Box", rate: 1350, seventyFivePercent: "5400" },

  // --- GROUND CHAKKAR (4 rows) ---
  { id: 23, category: "GROUND CHAKKAR", name: "Ground Chakkar BIG", content: "1 Box", rate: 30, seventyFivePercent: "120" },
  { id: 24, category: "GROUND CHAKKAR", name: "Ground Chakkar Special", content: "1 Box", rate: 60, seventyFivePercent: "240" },
  { id: 25, category: "GROUND CHAKKAR", name: "Ground Chakkar Deluxe", content: "1 Box", rate: 115, seventyFivePercent: "460" },
  { id: 26, category: "GROUND CHAKKAR", name: "WIRE Chakkar", content: "10 Box", rate: 130, seventyFivePercent: "520" },

  // --- FLOWER POTS (5 rows) ---
  { id: 27, category: "FLOWER POTS", name: "Flower Pots Big", content: "1 Box", rate: 60, seventyFivePercent: "240" },
  { id: 28, category: "FLOWER POTS", name: "Flower Pots Special", content: "1 Box", rate: 80, seventyFivePercent: "320" },
  { id: 29, category: "FLOWER POTS", name: "Flower Pots Asoka", content: "1 Box", rate: 110, seventyFivePercent: "440" },
  { id: 30, category: "FLOWER POTS", name: "Flower Pots Color KOTI", content: "1 Box", rate: 130, seventyFivePercent: "520" },
  { id: 31, category: "FLOWER POTS", name: "BONANZA SD", content: "1 Box", rate: 440, seventyFivePercent: "1760" },
  { id: 32, category: "FLOWER POTS", name: "FAST R&G", content: "1 Box", rate: 270, seventyFivePercent: "1080" },

  // --- ATOM BOMB (6 rows) ---
  { id: 33, category: "ATOM BOMB", name: "Bullet Bomb ", content: "1 Box", rate: 25, seventyFivePercent: "100" },
  { id: 34, category: "ATOM BOMB", name: "Hydro Bomb ", content: "1 Box", rate: 55, seventyFivePercent: "220" },
  { id: 35, category: "ATOM BOMB", name: "King of King ", content: "1 Box", rate: 75, seventyFivePercent: "300" },
  { id: 36, category: "ATOM BOMB", name: "Classic Bomb ", content: "1 Box", rate: 95, seventyFivePercent: "380" },
  { id: 37, category: "ATOM BOMB", name: "Dinosaur Bomb ", content: "1 Box", rate: 155, seventyFivePercent: "620" },
  { id: 38, category: "ATOM BOMB", name: "Agni Bomb ", content: "1 Box", rate: 175, seventyFivePercent: "700" },

  // --- ROCKET BOMB (3 rows) ---
  { id: 39, category: "ROCKET BOMB", name: "Rocket Bomb", content: "1 Box", rate: 55, seventyFivePercent: "220" },
  { id: 40, category: "ROCKET BOMB", name: " LUNIK Rocket", content: "1 Box", rate: 65, seventyFivePercent: "260" },
  { id: 41, category: "ROCKET BOMB", name: " CLASSIC Rocket", content: "1 Box", rate: 105, seventyFivePercent: "420" },

  // --- TWINKLING STAR (2 rows) ---
  { id: 42, category: "TWINKLING STAR", name: "1'' 1/2 Twinkling Star", content: "1 Box", rate: 25, seventyFivePercent: "100" },
  { id: 43, category: "TWINKLING STAR", name: " 4'' Twinkling Star", content: "1 Box", rate: 65, seventyFivePercent: "260" },

  // --- KIDS SPECIAL NOVELTY LIGHT (50 rows) ---
  ...kidsNoveltyNames.map((name, i) => ({
    id: 44 + i,
    category: "KIDS SPECIAL NOVELTY LIGHT",
    name: name,
    content: "1 Box",
    rate: kidsNoveltyRates[i],
    seventyFivePercent: kidsNoveltyDiscounts[i]
  })),

  // --- NIGHT ARRIVAL ATTRACTIONS (7 rows) ---
  { id: 94, category: "NIGHT ARRIVAL ATTRACTIONS", name: "Chotta Fancy", content: "1 Box", rate: 50, seventyFivePercent: "200" },
  { id: 95, category: "NIGHT ARRIVAL ATTRACTIONS", name: "2'' Single Fancy", content: "1 Box", rate: 100, seventyFivePercent: "400" },
  { id: 96, category: "NIGHT ARRIVAL ATTRACTIONS", name: "3'' Pipe Fancy", content: "1 Box", rate: 200, seventyFivePercent: "800" },
  { id: 97, category: "NIGHT ARRIVAL ATTRACTIONS", name: "3.5'' Pipe Fancy", content: "1 Box", rate: 240, seventyFivePercent: "960" },
  { id: 98, category: "NIGHT ARRIVAL ATTRACTIONS", name: "7 Shot", content: "1 Box", rate: 90, seventyFivePercent: "360" },
  { id: 99, category: "NIGHT ARRIVAL ATTRACTIONS", name: "4'' Pipe Fancy", content: "1 Box", rate: 400, seventyFivePercent: "160" },
  { id: 100, category: "NIGHT ARRIVAL ATTRACTIONS", name: "SKY Daneer 5*5 SHOT", content: "1 Box", rate: 1200, seventyFivePercent: "4800" },
  { id: 101, category: "NIGHT ARRIVAL ATTRACTIONS", name: "3''1/2 Single Double Ball", content: "1 Box", rate: 500, seventyFivePercent: "2000" },
  { id: 102, category: "NIGHT ARRIVAL ATTRACTIONS", name: "3''1/2 Single Triple Ball", content: "1 Box", rate: 700, seventyFivePercent: "2800" },
  { id: 103, category: "NIGHT ARRIVAL ATTRACTIONS", name: "4'' Nayagara Single Ball", content: "1 Box", rate: 450, seventyFivePercent: "1800" },
  { id: 104, category: "NIGHT ARRIVAL ATTRACTIONS", name: "2'' Fancy (Peacock)(Setout) ", content: "1 Box", rate: 4000, seventyFivePercent: "16000" },

  // Night Arrival Multicolor Shots
  { id: 105, category: "NIGHT ARRIVAL MULTI COLOR SHOTS", name: "12 SHOT Rider", content: "1 Box", rate: 90, seventyFivePercent: "360" },
  { id: 106, category: "NIGHT ARRIVAL MULTI COLOR SHOTS", name: "15 SHOT SHORT [SMT]", content: "1 Box", rate: 200, seventyFivePercent: "800" },
  { id: 107, category: "NIGHT ARRIVAL MULTI COLOR SHOTS", name: "30 SHOT SHORT", content: "1 Box", rate: 300, seventyFivePercent: "1200" },
  { id: 108, category: "NIGHT ARRIVAL MULTI COLOR SHOTS", name: "30 SHOT LONG [SMT]", content: "1 Box", rate: 350, seventyFivePercent: "1400" },
  { id: 109, category: "NIGHT ARRIVAL MULTI COLOR SHOTS", name: "60 SHOT [SMT]", content: "1 Box", rate: 700, seventyFivePercent: "2600" },
  { id: 110, category: "NIGHT ARRIVAL MULTI COLOR SHOTS", name: "120 SHOT", content: "1 Box", rate: 1400, seventyFivePercent: "5600" },
  { id: 111, category: "NIGHT ARRIVAL MULTI COLOR SHOTS", name: "240 SHOT", content: "1 Box", rate: 2800, seventyFivePercent: "11200" },

  // --- GIFT BoxES (5 rows) ---
  { id: 112, category: "GIFT BoxES", name: "MOTU PATLU (23 items)", content: "1 Box", rate: 300, seventyFivePercent: "-" },
  { id: 113, category: "GIFT BoxES", name: "GOOGLE & HAPPY DIWALI (33 items)", content: "1 Box", rate: 400, seventyFivePercent: "-" },
  { id: 114, category: "GIFT BoxES", name: "MARVEL & MINIONS (41 items)", content: "1 Box", rate: 580, seventyFivePercent: "-" },
  { id: 115, category: "GIFT BoxES", name: "MAHALAKSHMI (52 items)", content: "1 Box", rate: 800, seventyFivePercent: "-" },
  { id: 116, category: "GIFT BoxES", name: "ANDAL (72 items)", content: "1 Box", rate: 1100, seventyFivePercent: "-" },

  // --- FAMILY PACK (5 rows) ---
  { id: 117, category: "FAMILY PACK", name: "VIP BOX", content: "1 Pack", rate: 1000, seventyFivePercent: "-" },
  { id: 118, category: "FAMILY PACK", name: "Royal Pack", content: "1 Pack", rate: 2000, seventyFivePercent: "-" },
  { id: 119, category: "FAMILY PACK", name: " Star Family Pack", content: "1 Pack", rate: 3000, seventyFivePercent: "-" },
  { id: 120, category: "FAMILY PACK", name: "SMT Family Pack", content: "1 Pack", rate: 4000, seventyFivePercent: "-" },
  { id: 121, category: "FAMILY PACK", name: "Golden Family Pack", content: "1 Pack", rate: 5000, seventyFivePercent: "-" },

  // --- SPARKLERS (15 rows) ---
  ...sparklerNames.map((name, i) => ({
    id: 122 + i,
    category: "SPARKLERS",
    name: name,
    content: "10 pcs",
    rate: sparklerRates[i],
    seventyFivePercent: sparklerDiscounts[i]
  })),
];

const PriceList = ({ userRole }) => {
  const [quantities, setQuantities] = useState({});
  const [openOrderModal, setOpenOrderModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState("");
  const [snackSeverity, setSnackSeverity] = useState("success");

  // User details state
  const [userDetails, setUserDetails] = useState({
    name: "",
    phone: "",
    district: "",
    address: ""
  });

  const SHOP_WHATSAPP_NUMBER = "919080247608";

  const isMobile = useMediaQuery("(max-width:600px)", { noSsr: true });
  const isTinyMobile = useMediaQuery("(max-width:320px)", { noSsr: true });

  // --- GROUP PRODUCTS BY CATEGORY ---
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const groupedProducts = products.reduce((acc, product) => {
    if (!acc[product.category]) acc[product.category] = [];
    acc[product.category].push(product);
    return acc;
  }, {});

  const handleQuantityChange = (id, value) => {
    const qty = value === "" ? "" : Number(value);
    setQuantities((prev) => ({ ...prev, [id]: qty }));
  };

  // Get products in cart
  const getCartProducts = () => {
    return products
      .filter((p) => quantities[p.id] && quantities[p.id] > 0)
      .map((p) => ({
        productId: p.id,
        name: p.name,
        quantity: quantities[p.id],
        rate: p.rate,
        total: quantities[p.id] * p.rate,
      }));
  };

  // Calculate total amount
  const calculateTotal = () => {
    return getCartProducts().reduce((sum, item) => sum + item.total, 0);
  };

  const handlePlaceOrder = () => {
    const cartProducts = getCartProducts();
    if (cartProducts.length === 0) {
      setSnackMsg("Please fill quantity for at least one product");
      setSnackSeverity("warning");
      setSnackOpen(true);
      return;
    }

    setOpenOrderModal(true);
  };

  const handleUserDetailChange = (field, value) => {
    setUserDetails(prev => ({ ...prev, [field]: value }));
  };

  const confirmOrder = () => {
    const cartProducts = getCartProducts();
    const totalAmount = calculateTotal();

    // Validate user details
    if (!userDetails.name || !userDetails.phone || !userDetails.district) {
      setSnackMsg("Please fill all required fields");
      setSnackSeverity("warning");
      setSnackOpen(true);
      return;
    }

    // Create WhatsApp message
    let message = `*NEW ORDER RECEIVED*%0A%0A`;
    message += `*Customer Name:* ${userDetails.name}%0A`;
    message += `*Phone:* ${userDetails.phone}%0A`;
    message += `*District:* ${userDetails.district}%0A`;
    if (userDetails.address) {
      message += `*Address:* ${userDetails.address}%0A`;
    }
    message += `%0A*Order Details:*%0A%0A`;

    cartProducts.forEach((item, index) => {
      message += `${index + 1}. ${item.name} - ${item.quantity} x ${item.rate.toFixed(2)} = ₹${item.total.toFixed(2)}%0A`;
    });

    message += `%0A*Total Amount: ₹${totalAmount.toFixed(2)}*%0A%0A`;
    message += `*Thank you for your order!*`;

    // Open WhatsApp with pre-filled message
    const whatsappUrl = `https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, '_blank');

    // Reset form
    setQuantities({});
    setUserDetails({ name: "", phone: "", district: "", address: "" });
    setOpenOrderModal(false);

    setSnackMsg("Order placed successfully! WhatsApp message opened.");
    setSnackSeverity("success");
    setSnackOpen(true);
  };

  return (
    <div>
      {/* Category Filter + Place Order */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "10px",
        margin: "20px 5px",
        padding: "10px",
        backgroundColor: "#f5f5f5",
        borderRadius: "8px",
        boxShadow: "0px 2px 4px rgba(0,0,0,0.1)"
      }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel id="category-filter-label">Filter by Category</InputLabel>
          <Select
            labelId="category-filter-label"
            value={selectedCategory}
            label="Filter by Category"
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <MenuItem key={cat} value={cat}>
                {cat}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Typography sx={{ color: '#000000', fontWeight: 700, fontFamily: 'Arial' }}>PRICE LIST TABLE</Typography>

        <Tooltip title="Please fill quantity and Place the Order">
          <Button
            variant="contained"
            onClick={handlePlaceOrder}
            sx={{
              backgroundColor: "red",
              color: "white",
              fontWeight: "bold",
              animation: "blinkRed 1s infinite",
              padding: '5px 10px',
              "&:hover": { backgroundColor: "darkred" },
            }}
          >
            Place Order
          </Button>
        </Tooltip>
        <style jsx>{`
          @keyframes blinkRed {
            0%, 50%, 100% {
              background-color: red;
            }
            25%, 75% {
              background-color: darkred;
            }
          }
        `}</style>
      </div>

      {/* Table */}
      <TableContainer
        component={Paper}
        sx={{
          maxWidth: "100%",
          my: 2,
          maxHeight: 500,
          overflowY: "auto",
          overflowX: "auto",
        }}
      >
        <Table stickyHeader sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow>
              <TableCell align="center">S.No</TableCell>
              <TableCell align="center">Product Name</TableCell>
              {!isMobile && <TableCell align="center">Content</TableCell>}
              <TableCell align="center">75%</TableCell>
              <TableCell align="center">Price (₹)</TableCell>

              <TableCell align="center">Quantity</TableCell>
              {!isMobile && <TableCell align="center">Total Amount (₹)</TableCell>}
            </TableRow>
          </TableHead>

          <TableBody>
            {Object.keys(groupedProducts).map((category) => {
              if (selectedCategory !== "All" && selectedCategory !== category) return null;

              return (
                <React.Fragment key={category}>
                  <TableRow sx={{ bgcolor: "#cce5ff" }}>
                    <TableCell
                      colSpan={isMobile ? 5 : 7}
                      align="center"
                      sx={{ fontWeight: "bold" }}
                    >
                      {category}
                    </TableCell>
                  </TableRow>

                  {groupedProducts[category].map((p, i) => {
                    const finalAmount = quantities[p.id] ? (quantities[p.id] * p.rate) : 0;

                    return (
                      <TableRow key={p.id} sx={{ bgcolor: i % 2 === 0 ? "#f9fdfd" : "#f0f8ff" }}>
                        <TableCell align="center">{p.id}</TableCell>
                        <TableCell align="center">{p.name}</TableCell>
                        {!isMobile && <TableCell align="center">{p.content}</TableCell>}
                        <TableCell align="center" >
                          {p.category === "GIFT BoxES" || p.category === "FAMILY PACK" ? (
                            "-"
                          ) : (
                            <span
                              style={{
                                textDecoration: "line-through",
                                textDecorationThickness: "2px",   // thicker line
                                textDecorationColor: "#FF0000"        // or "black" for strong line
                              }}
                            >
                              {(p.rate * 4).toFixed(0)}
                            </span>
                          )}
                        </TableCell>

                        <TableCell align="center" sx={{ fontWeight: "bold" }}>
                          {p.rate.toFixed(2)}
                        </TableCell>

                        <TableCell>
                          <Tooltip title="Please enter quantity">
                            <TextField
                              type="number"
                              size="small"
                              value={quantities[p.id] || ""}
                              onChange={(e) => handleQuantityChange(p.id, e.target.value)}
                              inputProps={{
                                min: 0,
                                style: { textAlign: "center", padding: "4px 0" }
                              }}
                              sx={{
                                width: { xs: 50, sm: 70 },
                                "& input[type=number]::-webkit-outer-spin-button, & input[type=number]::-webkit-inner-spin-button": {
                                  WebkitAppearance: "none",
                                  margin: 0
                                },
                                "& input[type=number]": {
                                  MozAppearance: "textfield"
                                }
                              }}
                            />

                          </Tooltip>
                        </TableCell>
                        {!isMobile && (
                          <TableCell align="center" sx={{ fontWeight: "bold" }}>
                            {quantities[p.id] ? finalAmount.toFixed(2) : "-"}
                          </TableCell>
                        )}
                      </TableRow>
                    );
                  })}
                </React.Fragment>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Floating WhatsApp Button */}
      <Box
        sx={{
          position: "fixed",
          bottom: 20,
          right: 20,
          display: "flex",
          flexDirection: "column",
          gap: 2, // space between buttons
          zIndex: 1000,
        }}
      >
        {/* WhatsApp Button */}
        <Tooltip title="Place order via WhatsApp">
          <Button
            variant="contained"
            onClick={handlePlaceOrder}
            sx={{
              backgroundColor: "#25D366",
              color: "white",
              borderRadius: "50%",
              width: 60,
              height: 60,
              minWidth: 0,
              boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
              "&:hover": { backgroundColor: "#1ebe57" },
            }}
          >
            <WhatsAppIcon sx={{ fontSize: 32 }} />
          </Button>
        </Tooltip>

        {/* Call Button */}
        <Tooltip title="Call Shop Owner">
          <Button
            variant="contained"
            onClick={() => (window.location.href = "tel:+919080247608")}
            sx={{
              backgroundColor: "#007AFF",
              color: "white",
              borderRadius: "50%",
              width: 60,
              height: 60,
              minWidth: 0,
              boxShadow: "0px 4px 8px rgba(0,0,0,0.2)",
              "&:hover": { backgroundColor: "#005BBB" },
            }}
          >
            <PhoneIcon sx={{ fontSize: 32 }} />
          </Button>
        </Tooltip>
      </Box>

      {/* Order Summary Modal */}
     <Dialog
  open={openOrderModal}
  onClose={() => setOpenOrderModal(false)}
  maxWidth="md"
  fullWidth
>
  <DialogTitle>Confirm Your Order</DialogTitle>
  <DialogContent>
    <Typography variant="h6" gutterBottom>
      Order Summary
    </Typography>

    <TableContainer component={Paper} sx={{ maxHeight: 200, overflowY: "auto" }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Product</TableCell>
            <TableCell align="right">Qty</TableCell>
            <TableCell align="right">Price (₹)</TableCell>
            <TableCell align="right">Total (₹)</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {getCartProducts().map((product) => (
            <TableRow key={product.productId}>
              <TableCell>{product.name}</TableCell>
              <TableCell align="right">{product.quantity}</TableCell>
              <TableCell align="right">{product.rate.toFixed(2)}</TableCell>
              <TableCell align="right">{product.total.toFixed(2)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>

    <Typography variant="h6" align="right" sx={{ mt: 2 }}>
      Total: ₹{calculateTotal().toFixed(2)}
    </Typography>

    <Divider sx={{ my: 2 }} />

    <Typography variant="h6" gutterBottom>
      Customer Details
    </Typography>

    <Stack spacing={2} sx={{ mt: 1 }}>
      <TextField
        label="Full Name *"
        value={userDetails.name}
        onChange={(e) => handleUserDetailChange("name", e.target.value)}
        fullWidth
      />
      <TextField
        label="Phone Number *"
        value={userDetails.phone}
        onChange={(e) => handleUserDetailChange("phone", e.target.value)}
        fullWidth
      />
      <FormControl fullWidth>
        <InputLabel>District *</InputLabel>
        <Select
          value={userDetails.district}
          label="District *"
          onChange={(e) => handleUserDetailChange("district", e.target.value)}
        >
          {tamilNaduDistricts.map((district) => (
            <MenuItem key={district} value={district}>
              {district}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      <TextField
        label="Address"
        value={userDetails.address}
        onChange={(e) => handleUserDetailChange("address", e.target.value)}
        multiline
        rows={2}
        fullWidth
      />
    </Stack>
  </DialogContent>
  <DialogActions>
    <Button onClick={() => setOpenOrderModal(false)} color="secondary">
      Cancel
    </Button>
   <Button
  variant="contained"
  startIcon={<span>📱</span>}
  onClick={() => {
    if (calculateTotal() >= 3000) {
      confirmOrder();
    } else {
      setSnackMsg("Please select items worth ₹3000 or above to place the order.");
      setSnackOpen(true);
    }
  }}
  sx={{
    backgroundColor: calculateTotal() >= 3000 ? "primary.main" : "grey.400",
    color: "white",
    "&:hover": {
      backgroundColor: calculateTotal() >= 3000 ? "primary.dark" : "grey.500",
    },
  }}
>
  Confirm & Send via WhatsApp
</Button>

  </DialogActions>
</Dialog>




      <Snackbar
        open={snackOpen}
        autoHideDuration={3000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={() => setSnackOpen(false)} severity={snackSeverity} sx={{ width: "100%", backgroundColor: '#000', color: '#FFF' }}>
          {snackMsg}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default PriceList;