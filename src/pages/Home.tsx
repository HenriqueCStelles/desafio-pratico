import { Box, Container, Paper, Typography } from "@mui/material";
import Header from "../components/Header";
import { useEffect, useState } from "react";
import { auth, db } from "../components/firebase";
import { doc, getDoc } from "firebase/firestore";

import "../locales/i18n";
import { useTranslation } from "react-i18next";

type Users = {
  name: string;
  surname: string;
};

function Home() {
  const { t } = useTranslation();
  const [userDetails, setUserDetails] = useState<Users | null>(null);

  const userData = async () => {
    auth.onAuthStateChanged(async (user) => {
      if (user) {
        const docRef = doc(db, "Users", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUserDetails(docSnap.data() as Users);
        }
      }
    });
  };

  useEffect(() => {
    userData();
  }, []);

  return (
    <Box>
      <Header showBackButton />
      <Container>
        <Box sx={{ px: 25, py: 15 }}>
          <Paper data-testid="welcome-message" elevation={5}>
            {userDetails ? (
              <>
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                  <Typography sx={{ fontSize: "40px" }}>
                    {t("Bem-vindo(a)")}, {userDetails.name}{" "}
                    {userDetails.surname}!
                  </Typography>
                </Box>
              </>
            ) : (
              <Typography>{t("Carregando")}...</Typography>
            )}
          </Paper>
        </Box>
      </Container>
    </Box>
  );
}

export default Home;
