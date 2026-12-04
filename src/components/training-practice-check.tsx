"use client";

import { useState } from "react";
import { gradeQuestions, type TrainingRecord, type TrainingQuestion } from "@/lib/business-training";

export function TrainingPracticeCheck({ lesson, record, blocked, change, reflectionId = "training-reflection", labId = "practice-lab" }: {
  lesson: { id: string; practice: string; rubric: string[]; quiz: TrainingQuestion[] };
  record: TrainingRecord; blocked: boolean; change: (update: (record: TrainingRecord) => TrainingRecord) => void;
  reflectionId?: string; labId?: string;
}) {
  const [message, setMessage] = useState("");
  const grade = gradeQuestions(lesson.quiz, record.answers);
  return <>
    <section className="training-assignment"><span className="food-kicker">YOUR TURN</span><h3>Practise the decision</h3><p>{lesson.practice}</p>
      <a href={`#${labId}`} className="training-text-link">Use the practice workshop below ↓</a>
      <h4>Self-review rubric</h4><ul>{lesson.rubric.map(item => <li key={item}>{item}</li>)}</ul>
      <label htmlFor={reflectionId}>Your fictional practice answer (40 characters minimum; 4,000 maximum)</label>
      <textarea id={reflectionId} value={record.reflection} maxLength={4000} disabled={blocked} rows={6} onChange={event => {
        const reflection = event.target.value; change(previous => ({ ...previous, reflection, reviewed: false }));
      }} /><p className="training-counter">{record.reflection.trim().length} characters · Length is not a quality assessment; check your answer against the rubric.</p>
      <label className="training-review-check"><input type="checkbox" disabled={blocked || record.reflection.trim().length < 40} checked={record.reviewed} onChange={event => {
        const reviewed = event.target.checked; change(previous => ({ ...previous, reviewed }));
      }} />I have reviewed my answer against all three rubric points.</label>
    </section>
    <section className="training-quiz"><h3>Check your understanding</h3><p>Answer all three questions. All three correct, plus a reviewed practice answer, completes the lesson. You can retry; changing an answer resets the submitted check.</p>
      <form onSubmit={event => {
        event.preventDefault();
        if (grade.answered !== grade.total) { setMessage("Answer all three knowledge-check questions before submitting."); return; }
        change(previous => ({ ...previous, submitted: true })); setMessage("");
      }}>{lesson.quiz.map((question, questionIndex) => <fieldset className="training-question" disabled={blocked} key={`${lesson.id}-${questionIndex}`}><legend>{questionIndex + 1}. {question.prompt}</legend>
        {question.options.map((option, answerIndex) => <label key={option}><input type="radio" name={`${lesson.id}-question-${questionIndex}`} checked={record.answers[questionIndex] === answerIndex}
          onChange={() => change(previous => ({ ...previous, answers: previous.answers.map((answer, i) => i === questionIndex ? answerIndex : answer), submitted: false }))} />{option}</label>)}
        {record.submitted && <p className={record.answers[questionIndex] === question.answer ? "training-correct" : "training-warning"}><strong>{record.answers[questionIndex] === question.answer ? "Correct. " : "Review this. "}</strong>{question.explanation}</p>}
      </fieldset>)}{message && <p className="training-error" role="alert">{message}</p>}<button className="food-button food-coral" disabled={blocked} type="submit">{record.submitted ? "Check answers again" : "Check my answers"}</button></form>
      {record.submitted && <p role="status" className="training-quiz-result">{grade.correct} of {grade.total} correct. {grade.passed ? (record.reviewed ? "Knowledge check and practice reviewed." : "Knowledge check passed; finish and review your practice answer to complete this lesson.") : "Read the explanations and retry."}</p>}
    </section>
  </>;
}
