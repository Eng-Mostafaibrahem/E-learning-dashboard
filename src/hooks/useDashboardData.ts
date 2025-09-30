import { useQuery } from "@tanstack/react-query";
import {
  fetchAnnouncementsData,
  fetchQuizData,
  fetchQuizesData,
} from "../services/api";

export const useAnnouncementsData = () => {
  return useQuery({
    queryKey: ["announcements"],
    queryFn: fetchAnnouncementsData,
    staleTime: 5 * 60 * 1000,
  });
};

export const useQuizzesData = () => {
  return useQuery({
    queryKey: ["quizzes"],
    queryFn: fetchQuizesData,
    staleTime: 5 * 60 * 1000,
  });
};

export const useQuizData = (examId: string) => {
  return useQuery({
    queryKey: ["quizzes", examId],
    queryFn: () => fetchQuizData(examId),
    enabled: !!examId,
    staleTime: 5 * 60 * 1000,
  });
};
