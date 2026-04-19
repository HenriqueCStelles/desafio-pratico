import {
  Box,
  MenuItem,
  Paper,
  Select,
  Button,
  SelectChangeEvent,
  Typography,
} from "@mui/material";
import React from "react";

import LanguageIcon from "@mui/icons-material/Language";
import { signOut } from "firebase/auth";
import { auth } from "./firebase";
import { useNavigate } from "react-router-dom";

import "../locales/i18n";
import { useTranslation } from "react-i18next";

const Header = ({ showBackButton = false }) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [lang, setLang] = React.useState("PT-BR");

  const changeLanguage = (value) => {
    i18n.changeLanguage(value);
  };
  const handleChange = (event: SelectChangeEvent) => {
    setLang(event.target.value as string);
  };
  const logout = async () => {
    await signOut(auth);
    navigate("/");
  };

  return (
    <Box sx={{ w: "100%" }}>
      <Paper
        sx={{
          w: "100%",
          maxWidth: "1920px",
          background: "#5b2e91",
          borderRadius: 0,
        }}
      >
        <Box
          sx={{
            w: "100%",
            maxWidth: "1920px",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            px: 4,
            py: 3,
          }}
        >
          <Typography
            sx={{
              position: "absolute",
              left: "45%",
              fontSize: "75px",
              fontFamily: "sans-serif",
              color: "#ffff",
            }}
          >
            fly.id
          </Typography>
          <LanguageIcon sx={{ color: "#ffff", fontSize: "30px" }} />
          <Select value={lang} onChange={handleChange} sx={{ color: "#ffff" }}>
            <MenuItem value="PT-BR" onClick={() => changeLanguage("pt_br")}>
              {t("Português(BR)")}
            </MenuItem>
            <MenuItem value="EN-GB" onClick={() => changeLanguage("en_gb")}>
              {t("Inglês(GB)")}
            </MenuItem>
            <MenuItem value="EN-US" onClick={() => changeLanguage("en_us")}>
              {t("Inglês(US)")}
            </MenuItem>
            <MenuItem value="ES-ES" onClick={() => changeLanguage("es")}>
              {t("Espanhol(ES)")}
            </MenuItem>
          </Select>
          {showBackButton && (
            <Button sx={{ color: "#fff" }} onClick={() => logout()}>
              {t("SAIR")}
            </Button>
          )}
        </Box>
      </Paper>
    </Box>
  );
};

export default Header;
