import { Box, Typography } from "@mui/material";
import React from "react";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function SkeletonReact() {
  return (
    <Box>
      <Typography variant="h4">Welcome</Typography>
    <Box sx={{display: "flex",
        alignItems: "center",
        gap: 2,
        width: 400,
        p: 2,
        border: "1px solid #ddd",
      }}
    >
    
      <Skeleton
        circle
        width={80}
        height={80}
        baseColor="#999999"
        highlightColor="yellow"
      />

      
      <Box sx={{ flex: 1 }}>
        <Skeleton
          width="80%"
          height={20}
          highlightColor="yellow"
        />

        <Skeleton
          width="50%"
          height={20}
          highlightColor="yellow" direction="rtl" duration={3}
          style={{ marginTop: 10 }}
        />
        <Skeleton
        customHighlightBackground="
        linear-gradient( 90deg, red, yellow,green)"/>
      </Box>
        </Box>
    </Box>
  );
}