import React from "react";
import {
  Container,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  Paper,
} from "@mui/material";
import {
  Security as SecurityIcon,
  Dashboard as DashboardIcon,
  Devices as DevicesIcon,
  Language as LanguageIcon,
} from "@mui/icons-material";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";
import Header from "../components/layout/Header";

const Home: React.FC = () => {
  const { isAuthenticated, login, logout } = useAuth();
  const { t } = useTranslation();

  const handleAuthClick = () => {
    if (isAuthenticated) {
      logout();
    } else {
      login({
        id: "1",
        name: "Mostafa Ibrahem",
        email: "sasa@example.com",
      });
    }
  };

  const features = [
    {
      icon: <SecurityIcon color="primary" sx={{ fontSize: 40 }} />,
      title: t("home.features.auth"),
      description: t("home.features.auth_desc"),
    },
    {
      icon: <DashboardIcon color="primary" sx={{ fontSize: 40 }} />,
      title: t("home.features.dashboard"),
      description: t("home.features.dashboard_desc"),
    },
    {
      icon: <DevicesIcon color="primary" sx={{ fontSize: 40 }} />,
      title: t("home.features.responsive"),
      description: t("home.features.responsive_desc"),
    },
    {
      icon: <LanguageIcon color="primary" sx={{ fontSize: 40 }} />,
      title: t("home.features.i18n"),
      description: t("home.features.i18n_desc"),
    },
  ];

  return (
    <>
      <Header />
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
          pt: 10,
          pb: 4,
        }}
      >
        <Container maxWidth="lg">
          <Box textAlign="center" mb={6}>
            <Typography
              variant="h2"
              component="h1"
              gutterBottom
              sx={{
                color: "white",
                fontWeight: "bold",
                mb: 3,
                fontSize: { xs: "2.5rem", md: "3.5rem" },
              }}
            >
              {t("home.title")}
            </Typography>
            <Typography
              variant="h5"
              component="p"
              sx={{
                color: "rgba(255, 255, 255, 0.8)",
                mb: 4,
                maxWidth: 600,
                mx: "auto",
              }}
            >
              {t("home.subtitle")}
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={handleAuthClick}
              sx={{
                backgroundColor: "white",
                color: "primary.main",
                px: 4,
                py: 1.5,
                fontSize: "1.1rem",
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.9)",
                },
              }}
            >
              {isAuthenticated ? t("home.logoutButton") : t("home.loginButton")}
            </Button>
          </Box>

          <Paper
            elevation={3}
            sx={{
              p: 4,
              borderRadius: 3,
              backgroundColor: "rgba(255, 255, 255, 0.95)",
            }}
          >
            <Typography
              variant="h4"
              component="h2"
              textAlign="center"
              gutterBottom
              sx={{ mb: 4, color: "text.primary" }}
            >
              {t("home.features.title")}
            </Typography>
            <Grid container spacing={3}>
              {features.map((feature) => (
                <Grid item xs={12} sm={6} md={3} key={feature.title}>
                  <Card
                    sx={{
                      height: "100%",
                      textAlign: "center",
                      transition: "transform 0.2s ease-in-out",
                      "&:hover": {
                        transform: "translateY(-5px)",
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box mb={2}>{feature.icon}</Box>
                      <Typography variant="h6" component="h3" gutterBottom>
                        {feature.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {feature.description}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Container>
      </Box>
    </>
  );
};

export default Home;
