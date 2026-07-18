import { useResumeStore } from '../store/useResumeStore';

const TEMPLATES = [
  { id: 'modern', name: '✨ Modern' },
  { id: 'professional', name: '💼 Professional' },
  { id: 'minimal', name: '📄 Minimal' },
  { id: 'classic', name: '🎓 Classic' },
];

export default function TemplateSelector() {
  const { selectedTemplate, setSelectedTemplate } = useResumeStore();

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Choose Template</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {TEMPLATES.map((template) => (
          <button
            key={template.id}
            onClick={() => setSelectedTemplate(template.id)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
              selectedTemplate === template.id
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
            }`}
          >
            {template.name}
          </button>
        ))}
      </div>
    </div>
  );
}