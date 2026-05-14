import { useParams, Link } from 'react-router-dom';
import { useGetFormQuery, useGetResponsesQuery } from '../store/generatedApi';
import { LoadingSpinner, ErrorMessage, EmptyMessage } from '../components/States';

export default function Responses() {
  const { id } = useParams<{ id: string }>();

  const { data: formData, isLoading: isFormLoading, error: formError } = useGetFormQuery({ id: id! }, { skip: !id });
  const { data: responsesData, isLoading: isResponsesLoading, error: responsesError } = useGetResponsesQuery({ formId: id! }, { skip: !id });

  if (isFormLoading || isResponsesLoading) return <LoadingSpinner />;
  if (formError || !formData?.form) return <ErrorMessage message="Форму не знайдено" />;
  if (responsesError) return <ErrorMessage message="Помилка при завантаженні відповідей" />;

  const form = formData.form;
  const responses = responsesData?.responses || [];

  return (
    <div className="pb-20">
      {/* Заголовок */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Відповіді</h1>
          <p className="text-gray-600 text-sm mt-1">{form.title}</p>
        </div>
        <Link to="/" className="text-blue-600 hover:underline">← На головну</Link>
      </div>

      {/* Статистика */}
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="text-3xl font-bold text-purple-600">{responses.length}</div>
        <div className="text-gray-600 text-sm mt-1">Всього отримано відповідей</div>
      </div>

      {/* Список відповідей */}
      {responses.length === 0 ? (
        <EmptyMessage message="Поки що немає жодної відповіді на цю форму" />
      ) : (
        <div className="space-y-4">
          {responses.map((response, index) => (
            <div key={response.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 border-b pb-3 mb-4">
                Відповідь #{index + 1}
              </h2>

              {/* Показуємо всі питання та відповіді */}
              <div className="space-y-4">
                {form.questions.map((q) => {
                  const answer = response.answers.find((a) => a.questionId === q.id);
                  const answerText = answer?.value?.join(', ') || 'Немає відповіді';

                  return (
                    <div key={q.id} className="border-l-4 border-purple-200 pl-4">
                      <p className="text-sm font-medium text-gray-600">{q.title}</p>
                      <p className="text-gray-900 mt-1">{answerText}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}