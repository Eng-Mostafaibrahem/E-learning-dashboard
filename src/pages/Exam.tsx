import React, { useState } from "react";
import { useParams } from "react-router-dom";
import {
  Container,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemButton,
  Button,
  Box,
} from "@mui/material";
import { useQuizData } from "../hooks/useDashboardData";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import ErrorMessage from "../components/ui/ErrorMessage";
import { useTranslation } from "react-i18next";

const Exam: React.FC = () => {
  const { examId } = useParams<{ examId: string }>();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const { data: response, isLoading, error, refetch } = useQuizData(examId!);

  const { t } = useTranslation();
  const onAnswerSelect = (index: number) => {
    setSelectedAnswer(index);
  };

  const onSubmit = () => {
    if (response && currentQuestionIndex < response.data.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
    } else {
      alert(t('exam.completed'));
    }
  };

  if (isLoading) {
    return <LoadingSpinner message={t('exam.loading')} />;
  }

  if (error) {
    return (
      <ErrorMessage
        title={t('exam.errorTitle')}
        message={error.message}
        onRetry={refetch}
      />
    );
  }

  if (!response || !response.data) {
    return (
      <Typography sx={{ mt: 4, textAlign: "center" }}>
        {t('exam.noExamFound')}
      </Typography>
    );
  }

  const quiz = response.data;
  const totalQuestions = quiz.questions.length;
  const currentQuestionData = quiz.questions[currentQuestionIndex];
  const { text: question, options: answers } = currentQuestionData;

  return (
    <Container maxWidth="md" sx={{ mt: 7 }}>
      <Typography
        variant="h4"
        component="h1"
        align="center"
        gutterBottom
        sx={{ mb: 4 }}
      >
        {quiz.title}
      </Typography>
      <Paper elevation={3} sx={{ p: { xs: 2, sm: 3 }, borderRadius: 2 }}>
        <Typography
          variant="body2"
          color="text.secondary"
          align="center"
          sx={{ mb: 2 }}
        >
          {t('exam.questionProgress', { current: currentQuestionIndex + 1, total: totalQuestions })}
        </Typography>
        <Typography
          variant="h5"
          component="h2"
          fontWeight="bold"
          sx={{ mb: 3 }}
        >
          {question}
        </Typography>
        <List>
          {answers.map((option, index) => (
            <ListItem key={option._id} disablePadding sx={{ mb: 1.5 }}>
              <ListItemButton
                selected={selectedAnswer === index}
                onClick={() => onAnswerSelect(index)}
                sx={{ borderRadius: 1 }}
              >
                <Typography variant="body1">{option.text}</Typography>
              </ListItemButton>
            </ListItem>
          ))}
        </List>
        <Box sx={{ mt: 2.5 }}>
          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={onSubmit}
            disabled={selectedAnswer === null}
          >
            {currentQuestionIndex < totalQuestions - 1
              ? t('exam.nextButton')
              : t('exam.finishButton')}
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default Exam;
