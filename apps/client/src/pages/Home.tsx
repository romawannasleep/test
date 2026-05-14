import { Link } from 'react-router-dom';
import { useGetFormsQuery } from '../store/generatedApi';
import { LoadingSpinner, ErrorMessage, EmptyMessage } from '../components/States';

export default function Home() {
  const { data, isLoading, error } = useGetFormsQuery();

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message="Помилка при завантаженні форм" />;

  const forms = data?.forms || [];

  return (
    <div>
      {/* Заголовок */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Мої форми</h1>
        <Link
          to="/forms/new"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md shadow-sm transition-colors"
        >
          + Створити форму
        </Link>
      </div>

      {/* Список форм */}
      {forms.length === 0 ? (
        <EmptyMessage message="Форми не знайдені. Створіть першу форму!" />
      ) : (
        <div className="space-y-3">
          {forms.map((form) => (
            <div key={form.id} className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-gray-900">{form.title}</h2>
                  {form.description && <p className="text-gray-600 text-sm mt-1">{form.description}</p>}
                </div>

                <div className="flex gap-2">
                  <Link
                    to={`/forms/${form.id}/fill`}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-sm font-medium transition"
                  >
                    Заповнити
                  </Link>
                  <Link
                    to={`/forms/${form.id}/responses`}
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-3 py-1.5 rounded text-sm font-medium transition"
                  >
                    Відповіді
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}