import React, { useState } from "react";
import { Box, Container, Grid, Typography, useMediaQuery } from "@mui/material";
import {
  People as PeopleIcon,
  AttachMoney as MoneyIcon,
  ShoppingCart as CartIcon,
  TrendingUp as TrendingIcon,
  Assignment as AssignmentIcon,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import StatsCard from "../components/ui/StatsCard";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import ErrorMessage from "../components/ui/ErrorMessage";
import AnnouncementsSlider from "../components/ui/AnnouncementsSlider";
import {
  useAnnouncementsData,
  useQuizzesData,
} from "../hooks/useDashboardData";
import { useTheme } from "@emotion/react";

const Dashboard: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { t } = useTranslation();

  const { data, isLoading, error, refetch } = useAnnouncementsData();
  const { data: exams } = useQuizzesData();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const stats = [
    {
      title: t("dashboard.stats.totalUsers"),
      value: data?.data.length || "1,234",
      subtitle: t("dashboard.stats.growthSubtitle"),
      icon: <PeopleIcon sx={{ fontSize: 40 }} />,
      color: "primary" as const,
    },
    {
      title: t("dashboard.stats.totalQuizzes", "Total Quizzes"),
      value: exams?.data?.length ?? 0,
      subtitle: t("dashboard.stats.availableQuizzes", "Available to start"),
      icon: <AssignmentIcon sx={{ fontSize: 40 }} />,
      color: "success" as const,
    },
  ];

  return (
    <Container >
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4 }}>
        {t("dashboard.title")}
      </Typography>

      <AnnouncementsSlider announcements={data?.data || []} />

      {error && (
        <ErrorMessage
          title={t("dashboard.errorTitle")}
          message={error.message}
          onRetry={() => refetch()}
        />
      )}

      {isLoading ? (
        <LoadingSpinner message={t("common.loading")} />
      ) : (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <StatsCard
                title={stat.title}
                value={stat.value}
                subtitle={stat.subtitle}
                icon={stat.icon}
                color={stat.color}
                loading={isLoading}
              />
            </Grid>
          ))}
        </Grid>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Box
            sx={{
              p: 3,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2,
              minHeight: 300,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography variant="h6" color="text.secondary">
              {t("dashboard.chartPlaceholder")}
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12} md={4}>
          <Box
            sx={{
              p: 3,
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2,
              minHeight: 300,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography variant="h6" color="text.secondary">
              {t("dashboard.activityPlaceholder")}
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
