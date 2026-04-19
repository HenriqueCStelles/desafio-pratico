import {
  Box,
  Button,
  Container,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { auth } from "./firebase";
import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";

import "../locales/i18n";
import { useTranslation } from "react-i18next";

function Login() {
  const { t } = useTranslation();

  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [open, setOpen] = React.useState(false);

  const handleSubmit = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/home");
    } catch {
      setOpen(true);
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Container>
      <Box sx={{ px: 25, py: 15 }}>
        <Typography sx={{ fontSize: "40px" }}>{t("Entrar")}</Typography>
        <Box sx={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <TextField
            required
            id="outlined-basic"
            label="Email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            variant="outlined"
          ></TextField>
          <TextField
            required
            id="outlined-basic"
            label={t("Senha")}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            variant="outlined"
            type="password"
          ></TextField>
        </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", my: 3 }}>
          <Button
            onClick={handleSubmit}
            variant="contained"
            sx={{ backgroundColor: "#6cbd31", fontSize: "15px" }}
          >
            {t("ENVIAR")}
          </Button>
          <Snackbar
            open={open}
            autoHideDuration={6000}
            onClose={handleClose}
            message={t("Email ou senha incorretos! Tente Novamente.")}
          />
          <Button
            variant="outlined"
            sx={{ color: "#8d6fb4", fontSize: "15px", borderColor: "#8d6fb4" }}
          >
            {t("ESQUECI MINHA SENHA")}
          </Button>
        </Box>
      </Box>
    </Container>
  );
}

export default Login;
