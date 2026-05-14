import { useState } from 'react';
import type { QuestionInput } from '../store/generatedApi';

export type LocalQuestion = QuestionInput & { localId: string };

export const useFormBuilder = () => {
  const [title, setTitle] = useState('Нова форма');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState<LocalQuestion[]>([]);

  const addQuestion = () => {
    const newQuestion: LocalQuestion = {
      localId: Date.now().toString(),
      type: 'TEXT',
      title: '',
      options: [],
      required: false,
    };
    setQuestions([...questions, newQuestion]);
  };

  const updateQuestion = (localId: string, updates: Partial<LocalQuestion>) => {
    setQuestions((prev) =>
      prev.map((q) => (q.localId === localId ? { ...q, ...updates } : q))
    );
  };

  const removeQuestion = (localId: string) => {
    setQuestions((prev) => prev.filter((q) => q.localId !== localId));
  };

  const addOption = (localId: string) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.localId === localId) {
          return { ...q, options: [...(q.options || []), `Вариант ${(q.options?.length || 0) + 1}`] };
        }
        return q;
      })
    );
  };

  const updateOption = (localId: string, optionIndex: number, newValue: string) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.localId === localId && q.options) {
          const newOptions = [...q.options];
          newOptions[optionIndex] = newValue;
          return { ...q, options: newOptions };
        }
        return q;
      })
    );
  };

  const removeOption = (localId: string, optionIndex: number) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.localId === localId && q.options) {
          return { ...q, options: q.options.filter((_, i) => i !== optionIndex) };
        }
        return q;
      })
    );
  };

  const getSubmitData = () => {
    return {
      title,
      description,
      questions: questions.map((q) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { localId, ...rest } = q;
        return rest;
      }),
    };
  };

  return {
    title, setTitle,
    description, setDescription,
    questions,
    addQuestion, updateQuestion, removeQuestion,
    addOption, updateOption, removeOption,
    getSubmitData,
  };
};