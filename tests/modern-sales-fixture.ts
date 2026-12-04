import { finalQuestions, lifecycleStages, modernLessons, modernWorkshops } from "../src/lib/modern-sales-course";
import { newModernProgress } from "../src/lib/modern-sales-training";

export function completedModernProgress() {
  const progress = newModernProgress();
  const practice = "Fictional practice: verify audience permission, assign an accountable role, carry minimum context, measure a baseline, and review a bounded experiment.";
  for (const lesson of modernLessons) progress.lessons[lesson.id] = {
    reflection: practice, reviewed: true, answers: lesson.quiz.map(question => question.answer), submitted: true
  };
  progress.selectedChannels = ["youtube", "instagram"];
  for (const id of progress.selectedChannels) for (const stage of lifecycleStages)
    progress.channelPlans[id][stage.id] = { action: practice, owner: "Channel owner", tool: "Practice worksheet", context: practice };
  progress.journey = ["youtube", "instagram", "messaging"].map(channel => ({
    channel, stage: "marketing", owner: "Channel owner", trigger: practice, context: practice,
    permission: "marketing-permitted", fallback: practice
  }));
  for (const workshop of modernWorkshops) progress.workshops[workshop.id] = {
    reviewed: true, values: Object.fromEntries(workshop.fields.map(field => [field.id, practice]))
  };
  progress.final = { answers: finalQuestions.map(question => question.answer), submitted: true };
  return progress;
}
