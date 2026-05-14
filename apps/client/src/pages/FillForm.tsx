import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetFormQuery, useSubmitResponseMutation } from '../store/generatedApi';
import { LoadingSpinner, ErrorMessage } from '../components/States';
import { showSuccess, showError } from '../utils/notifications';

export default function FillForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const { data, isLoading, error } = useGetFormQuery({ id: id! }, { skip: !id });
  const [submitResponse, { isLoading: isSubmitting }] = useSubmitResponseMutation();
  const [answers, setAnswers] = useState<Record<string, string[]>>({});

  if (isLoading) return <LoadingSpinner />;
  if (error || !data?.form) return <ErrorMessage message="Форму не знайдено" />;

  const form = data.form;

  // Коли користувач змінює відповідь
  const handleAnswerChange = (questionId: string, value: string, isCheckbox: boolean = false) => {
    setAnswers((prev) => {
      if (!isCheckbox) {
        // Для текстових та radio-питань - одна відповідь
        return { ...prev, [questionId]: [value] };
      }

      // Для checkbox - можна вибрати кілька
      const currentAnswers = prev[questionId] || [];
      if (currentAnswers.includes(value)) {
        // Якщо вже вибрано - видаляємо
        return { ...prev, [questionId]: currentAnswers.filter((v) => v !== value) };
      } else {
        // Якщо не вибрано - додаємо
        return { ...prev, [questionId]: [...currentAnswers, value] };
      }
    });
  };

  // Валідація перед відправкою
  const validateAnswers = (): boolean => {
    for (const q of form.questions) {
      // Перевірка обов'язкових питань
      if (q.required && (!answers[q.id] || answers[q.id].length === 0)) {
        showError(`Будь ласка, дайте відповідь на: "${q.title}"`);
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Валідуємо
    if (!validateAnswers()) return;

    // Готуємо дані для відправки
    const formattedAnswers = Object.entries(answers).map(([questionId, value]) => ({
      questionId,
      value,
    }));

    try {
      await submitResponse({ formId: form.id, answers: formattedAnswers }).unwrap();
      showSuccess('Форму успішно надіслано!');
      navigate('/');
    } catch (err) {
      console.error(err);
      showError('Помилка при відправці форми');
    }
  };

  return (
    <div className="max-w-3xl mx-auto pb-20">
      <div className="bg-white p-6 rounded-lg shadow-sm border-t-8 border-purple-600 mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{form.title}</h1>
        {form.description && <p className="text-gray-600 mt-2">{form.description}</p>}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {form.questions.map((q) => (
          <div key={q.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              {q.title} {q.required && <span className="text-red-500">*</span>}
            </h3>

            {/* Змінили перевірки на точні рядкові значення */}
            {q.type === 'TEXT' && (
              <input
                type="text"
                placeholder="Ваша відповідь"
                className="w-full border-b border-gray-300 focus:border-purple-600 focus:outline-none py-1 transition-colors"
                onChange={(e) => handleAnswerChange(q.id, e.target.value)}
              />
            )}

            {q.type === 'DATE' && (
              <input
                type="date"
                className="border border-gray-300 rounded-md p-2 focus:border-purple-600 focus:outline-none"
                onChange={(e) => handleAnswerChange(q.id, e.target.value)}
              />
            )}

            {q.type === 'MULTIPLE_CHOICE' && (
              <div className="space-y-2">
                {q.options?.map((opt, i) => (
                  <label key={i} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name={`question-${q.id}`}
                      value={opt}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                      className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                    />
                    <span className="text-gray-700">{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {q.type === 'CHECKBOX' && (
              <div className="space-y-2">
                {q.options?.map((opt, i) => (
                  <label key={i} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      value={opt}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value, true)}
                      className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
                    />
                    <span className="text-gray-700">{opt}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white font-semibold py-2 px-8 rounded-md shadow-sm transition-colors"
          >
            {isSubmitting ? 'Відправка...' : 'Надіслати'}
          </button>
        </div>
      </form>
    </div>
  );
}