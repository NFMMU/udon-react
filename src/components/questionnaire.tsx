"use client";

import * as React from "react";
import { cn } from "../lib/cn";

export interface QuestionnaireQuestion {
  id: string;
  label: string;
  type: "text" | "number" | "select" | "radio" | "checkbox" | "textarea";
  required?: boolean;
  options?: { label: string; value: string }[];
  placeholder?: string;
}

export interface QuestionnaireProps {
  title: string;
  description?: string;
  questions: QuestionnaireQuestion[];
  onSubmit: (answers: Record<string, string | string[]>) => void;
  submitLabel?: string;
}

export function Questionnaire({
  title,
  description,
  questions,
  onSubmit,
  submitLabel = "送信",
}: QuestionnaireProps) {
  const [answers, setAnswers] = React.useState<Record<string, string | string[]>>({});
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    onSubmit(answers);
  };

  const handleChange = (id: string, value: string | string[]) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  if (submitted) {
    return (
      <div className="flex flex-col gap-4 max-w-2xl mx-auto">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <div className="bg-success/10 border border-success rounded-lg p-4">
          <p className="text-success text-sm font-medium">回答を送信しました。</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 max-w-2xl mx-auto">
      <div>
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        {description ? (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {questions.map((q) => (
        <div key={q.id} className="flex flex-col gap-2">
          <label className={cn("text-sm font-medium text-foreground", q.required && "font-bold")}>
            {q.label}
            {q.required ? <span className="ml-1 text-xs text-destructive">（必須）</span> : null}
          </label>
          {q.type === "text" || q.type === "number" ? (
            <input
              type={q.type}
              id={q.id}
              required={q.required}
              placeholder={q.placeholder}
              value={typeof answers[q.id] === "string" ? answers[q.id] : ""}
              onChange={(e) => handleChange(q.id, e.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            />
          ) : q.type === "textarea" ? (
            <textarea
              id={q.id}
              required={q.required}
              placeholder={q.placeholder}
              value={typeof answers[q.id] === "string" ? answers[q.id] : ""}
              onChange={(e) => handleChange(q.id, e.target.value)}
              className="min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            />
          ) : q.type === "select" ? (
            <select
              id={q.id}
              required={q.required}
              value={typeof answers[q.id] === "string" ? answers[q.id] : ""}
              onChange={(e) => handleChange(q.id, e.target.value)}
              className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">{q.placeholder ?? "選択してください"}</option>
              {q.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          ) : q.type === "radio" ? (
            <div className="flex flex-col gap-2">
              {q.options?.map((opt) => (
                <label key={opt.value} className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                  <input
                    type="radio"
                    name={q.id}
                    value={opt.value}
                    checked={answers[q.id] === opt.value}
                    onChange={() => handleChange(q.id, opt.value)}
                    className="h-4 w-4 shrink-0 rounded border border-input bg-background text-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          ) : q.type === "checkbox" ? (
            <div className="flex flex-col gap-2">
              {q.options?.map((opt) => (
                <label key={opt.value} className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    value={opt.value}
                    checked={(answers[q.id] as string[] | undefined)?.includes(opt.value)}
                    onChange={(e) => {
                      const current = (answers[q.id] as string[] | undefined) ?? [];
                      const next = e.target.checked
                        ? [...current, opt.value]
                        : current.filter((v) => v !== opt.value);
                      handleChange(q.id, next);
                    }}
                    className="h-4 w-4 shrink-0 rounded border border-input bg-background text-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          ) : null}
        </div>
      ))}
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90"
      >
        {submitLabel}
      </button>
    </form>
  );
}
