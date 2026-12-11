"use client";

import { useEffect, useRef } from "react";
import { Box, InputAdornment, TextField } from "@mui/material";

export default function SearchField() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <TextField
      inputRef={inputRef}
      placeholder="поиск по урокам, ученикам..."
      variant="outlined"
      sx={{
        width: "100%",
        maxWidth: 560,
        "& .MuiOutlinedInput-root": {
          height: 36,
          borderRadius: "8px",
          backgroundColor: "#F8FAFC",
          paddingLeft: "14px",
          paddingRight: "10px",
          "& fieldset": {
            borderColor: "#E9EEF5",
          },
          "&:hover fieldset": {
            borderColor: "#DFE4EB",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#CBD5E1",
            borderWidth: "1px",
          },
        },
        "& .MuiOutlinedInput-input": {
          padding: "8px 0",
          color: "#0F172A",
          "&::placeholder": {
            color: "#94A3B8",
            opacity: 1,
          },
        },
        "& .MuiInputAdornment-root": {
          height: "auto",
          marginLeft: 0,
          marginRight: 0,
        },
      }}
      slotProps={{
        htmlInput: {
          "aria-label": "Поиск по урокам и ученикам",
        },
        input: {
          startAdornment: (
            <InputAdornment position="start" sx={{ mr: "8px" }}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{ display: "block" }}
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <Box
                component="span"
                aria-hidden="true"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  height: 22,
                  minWidth: 26,
                  px: "5px",
                  borderRadius: "6px",
                  border: "1px solid #E2E8F0",
                  backgroundColor: "#FFFFFF",
                  color: "#94A3B8",
                  fontSize: 10,
                  fontWeight: 500,
                  lineHeight: 1,
                  letterSpacing: "0.02em",
                  userSelect: "none",
                }}
              >
                ⌘K
              </Box>
            </InputAdornment>
          ),
        },
      }}
    />
  );
}
