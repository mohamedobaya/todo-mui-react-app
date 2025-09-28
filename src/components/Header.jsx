import React from "react";
import { Badge, Box, Grid, IconButton, Typography } from "@mui/material";
import MailIcon from "@mui/icons-material/Mail";
import SunnyIcon from "@mui/icons-material/Sunny";
import BedtimeIcon from "@mui/icons-material/Bedtime";

const Header = ({ theme, handleTheme, noOfItems }) => {
  return (
    <Box sx={{ display: "flex", justifySelf: "center", marginTop: "2em" }}>
      <Grid
        container
        sx={{
          width: { xs: "19em", md: "30em" },
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Grid>
          <Typography variant="h4">TODO-APP</Typography>
        </Grid>
        <Grid>
          <IconButton onClick={handleTheme}>
            {theme === "light" ? <BedtimeIcon /> : <SunnyIcon />}
          </IconButton>
        </Grid>
        <Grid>
          <Badge badgeContent={noOfItems} color="primary">
            <MailIcon />
          </Badge>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Header;
