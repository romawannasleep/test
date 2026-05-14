import { useNavigate } from 'react-router-dom';
import { useCreateFormMutation } from '../store/generatedApi';
import { useFormBuilder } from '../hooks/useFormBuilder';
import { showSuccess, showError } from '../utils/notifications';

export default function CreateForm() {
  const navigate = useNavigate();
  const formBuilder = useFormBuilder();
  const [createForm, { isLoading }] = useCreateFormMutation();

  // Валідація форми перед відправкою
  const validateForm = (): boolean => {
    // Перевірка назви форми
    if (!formBuilder.title.trim()) {
      showError('Введіть назву форми');
      return false;
    }

    // Перевірка на наявність питань
    if (formBuilder.questions.length === 0) {
      showError('Форма повинна містити хоча б одне питання');
      return false;
    }

    // Перевірка кожного питання
    for (const q of formBuilder.questions) {
      // Перевірка заголовка питання
      if (!q.title.trim()) {
        showError('Всі питання повинні мати текст');
        return false;
      }

      // Перевірка варіантів для вибір-питань
      if ((q.type === 'MULTIPLE_CHOICE' || q.type === 'CHECKBOX') && !q.options?.length) {
        showError(`Питання "${q.title}" повинно мати варіанти`);
        return false;
      }

      // Перевірка що всі варіанти заповнені
      if (q.options?.some((opt) => !opt.trim())) {
        showError('Всі варіанти відповіді повинні бути заповнені');
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async () => {
    // Спочатку валідуємо
    if (!validateForm()) return;

    try {
      const data = formBuilder.getSubmitData();
      await createForm(data).unwrap();
      showSuccess('Форму успішно створено!');
      navigate('/');
    } catch (error) {
      console.error('Помилка:', error);
      showError('Не вдалося зберегти форму. Спробуйте ще раз.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto pb-20">
      <div className="bg-white p-6 rounded-lg shadow-sm border-t-8 border-purple-600 mb-6">
        <input
          type="text"
          value={formBuilder.title}
          onChange={(e) => formBuilder.setTitle(e.target.value)}
          className="w-full text-3xl font-bold text-gray-900 border-b-2 border-transparent focus:border-purple-600 focus:outline-none pb-2 mb-4 transition-colors"
          placeholder="Назва форми"
        />
        <input
          type="text"
          value={formBuilder.description}
          onChange={(e) => formBuilder.setDescription(e.target.value)}
          className="w-full text-gray-600 border-b border-transparent focus:border-gray-300 focus:outline-none pb-1"
          placeholder="Опис (необов'язково)"
        />
      </div>

      <div className="space-y-6">
        {formBuilder.questions.map((q) => (
          <div key={q.localId} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <input
                type="text"
                value={q.title}
                onChange={(e) => formBuilder.updateQuestion(q.localId, { title: e.target.value })}
                className="grow bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-md focus:ring-purple-500 focus:border-purple-500 block p-2.5"
                placeholder="Питання"
              />
              <select
                value={q.type}
                onChange={(e) => {
                  const value = e.target.value as 'TEXT' | 'MULTIPLE_CHOICE' | 'CHECKBOX' | 'DATE';
                  formBuilder.updateQuestion(q.localId, { type: value });
                }}
                className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-md focus:ring-purple-500 focus:border-purple-500 p-2.5 w-full sm:w-48"
              >
                <option value="TEXT">Текст (рядок)</option>
                <option value="MULTIPLE_CHOICE">Один зі списку</option>
                <option value="CHECKBOX">Кілька зі списку</option>
                <option value="DATE">Дата</option>
              </select>
            </div>

            {(q.type === 'MULTIPLE_CHOICE' || q.type === 'CHECKBOX') && (
              <div className="space-y-2 mb-4">
                {q.options?.map((opt, optIndex) => (
                  <div key={optIndex} className="flex items-center gap-2">
                    <div className={`w-4 h-4 border border-gray-400 ${q.type === 'MULTIPLE_CHOICE' ? 'rounded-full' : 'rounded-sm'}`} />
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => formBuilder.updateOption(q.localId, optIndex, e.target.value)}
                      className="border-b border-gray-300 focus:border-purple-500 focus:outline-none px-1 py-0.5 text-sm w-full max-w-xs"
                    />
                    <button
                  onClick={() => formBuilder.removeOption(q.localId, optIndex)}
                  className="text-gray-400 hover:text-red-500"
                >
                  ✕
                </button>
                  </div>
                ))}
                <button
                  onClick={() => formBuilder.addOption(q.localId)}
                  className="text-sm text-blue-600 hover:underline mt-2 inline-block"
                >
                  Додати варіант
                </button>
              </div>
            )}

            <div className="flex justify-end items-center gap-4 border-t border-gray-100 pt-4 mt-2">
              <label className="flex items-center gap-2 text-sm text-gray-600">
                <input
                  type="checkbox"
                  checked={q.required || false}
                  onChange={(e) => formBuilder.updateQuestion(q.localId, { required: e.target.checked })}
                  className="rounded text-purple-600 focus:ring-purple-500"
                />
                Обов'язкове
              </label>
              <button
                onClick={() => formBuilder.removeQuestion(q.localId)}
                className="text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-md text-sm font-medium transition-colors"
              >
                Видалити
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg flex justify-center gap-4 z-10">
        <button
          onClick={formBuilder.addQuestion}
          className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-6 rounded-md shadow-sm transition-colors"
        >
          + Додати питання
        </button>
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white font-semibold py-2 px-6 rounded-md shadow-sm transition-colors"
        >
          {isLoading ? 'Збереження...' : 'Зберегти форму'}
        </button>
      </div>
    </div>
  );
}