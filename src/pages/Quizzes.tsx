import React, { useState } from "react";
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  CardActionArea,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useQuizzesData } from "../hooks/useDashboardData";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import ErrorMessage from "../components/ui/ErrorMessage";
const Quizzes: React.FC = () => {
  const { t } = useTranslation();
  const { data: response, isLoading, error, refetch } = useQuizzesData();

  if (isLoading) {
    return <LoadingSpinner message={t('quizzes.loading')} />;
  }

  if (error) {
    return (
      <ErrorMessage
        title={t('quizzes.errorTitle')}
        message={error.message}
        onRetry={refetch}
      />
    );
  }

  if (!response || !response.data || response.data.length === 0) {
    return (
      <Typography sx={{ mt: 4, textAlign: "center" }}>
        {t('quizzes.noQuizzes')}
      </Typography>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 7, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4 }}>
        {t('quizzes.availableQuizzes')}
      </Typography>
      <Grid container spacing={3}>
        {response.data.map((quiz) => (
          <Grid item key={quiz._id} xs={12} sm={6} md={4}>
            <Card sx={{ height: "100%" }}>
              <CardActionArea
                component={Link}
                to={`/dashboard/exam/${quiz._id}`}
                sx={{ height: "100%", display: "flex", flexDirection: "column" }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5" component="h2">
                    {quiz.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {quiz.description}
                  </Typography>
                </CardContent>
                <Box
                  sx={{
                    width: "100%",
                    p: 2,
                    pt: 0,
                    textAlign: "right",
                    color: "text.secondary",
                  }}
                >
                  <Typography variant="body2">
                    {t('quizzes.questionCount', { count: quiz.questions.length })}
                  </Typography>
                </Box>
              </CardActionArea>
            </Card>
          </Grid>
          ))}
      </Grid>
    </Container>
  );
};

export default Quizzes;
