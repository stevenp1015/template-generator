import { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import { templatePresets, categories, getPresetsByCategory } from '../utils/templatePresets';

export const TemplatePresetsModal = ({ isOpen, onClose, onSelectPreset }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  if (!isOpen) return null;

  const filteredPresets = getPresetsByCategory(selectedCategory);

  const handleSelectPreset = (preset) => {
    onSelectPreset(preset.options);
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-yellow-500" />
              Template Presets
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              Start with a professionally designed template
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 px-6 py-4 bg-gray-50 border-b overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Presets Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPresets.map((preset) => (
              <button
                key={preset.id}
                onClick={() => handleSelectPreset(preset)}
                className="group text-left border-2 border-gray-200 rounded-lg p-4 hover:border-blue-500 hover:shadow-lg transition-all bg-white"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="text-3xl">{preset.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">
                      {preset.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {preset.category}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-600">{preset.description}</p>

                {/* Preview Colors */}
                <div className="flex gap-1 mt-3">
                  <div
                    className="w-6 h-6 rounded"
                    style={{
                      backgroundColor: `hsl(${preset.options.baseHue}, 70%, 50%)`,
                    }}
                  />
                  <div
                    className="w-6 h-6 rounded"
                    style={{
                      backgroundColor: `hsl(${preset.options.baseHue}, 60%, 70%)`,
                    }}
                  />
                  <div
                    className="w-6 h-6 rounded"
                    style={{
                      backgroundColor: `hsl(${preset.options.baseHue}, 50%, 90%)`,
                    }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
