import React from 'react';
import { UploadCloud } from 'lucide-react';

export const InputField = ({ label, id, className = '', ...props }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-2">
      {label}
    </label>
    <input 
      id={id} 
      {...props} 
      className={`w-full bg-gray-800 border border-gray-600 rounded-md p-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition-all duration-200 hover:border-gray-500 ${className}`}
    />
  </div>
);

export const TextareaField = ({ label, id, className = '', ...props }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-2">
      {label}
    </label>
    <textarea 
      id={id} 
      {...props} 
      className={`w-full bg-gray-800 border border-gray-600 rounded-md p-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition-all duration-200 hover:border-gray-500 ${className}`}
    />
  </div>
);

export const SelectField = ({ label, id, options, className = '', ...props }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-2">
      {label}
    </label>
    <select 
      id={id} 
      {...props} 
      className={`w-full bg-gray-800 border border-gray-600 rounded-md p-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition-all duration-200 hover:border-gray-500 ${className}`}
    >
      {options.map(opt => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

export const CheckboxField = ({ label, id, className = '', ...props }) => (
  <div className={`flex items-center gap-2 pt-6 ${className}`}>
    <input 
      id={id} 
      type="checkbox" 
      {...props} 
      className="h-4 w-4 rounded bg-gray-800 border-gray-600 text-indigo-500 focus:ring-indigo-500 focus:ring-2 transition-all duration-200" 
    />
    <label htmlFor={id} className="text-sm font-medium text-gray-300">
      {label}
    </label>
  </div>
);

export const FileUploadField = ({ label, name, value, onChange, multiple = false }) => {
  const [preview, setPreview] = React.useState(value);
  const fileInputRef = React.useRef(null);

  React.useEffect(() => {
    if (typeof value === 'string' || value === null) {
      setPreview(value);
    } else if (value instanceof File) {
      setPreview(URL.createObjectURL(value));
    } else if (value instanceof FileList) {
      setPreview(Array.from(value).map(file => URL.createObjectURL(file)));
    }
  }, [value]);

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">
        {label}
      </label>
      <div className="mt-2 flex items-center gap-4">
        <div className="w-24 h-24 flex-shrink-0 bg-gray-700 rounded-md flex items-center justify-center border-2 border-dashed border-gray-600 hover:border-gray-500 transition-colors">
          {(preview && !multiple) && (
            <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-md" />
          )}
          {(!preview || multiple) && (
            <UploadCloud className="text-gray-500" size={24} />
          )}
        </div>
        <input 
          type="file" 
          ref={fileInputRef} 
          name={name} 
          multiple={multiple} 
          onChange={(e) => onChange(multiple ? e.target.files : e.target.files[0])} 
          className="hidden" 
          accept="image/*"
        />
        <button 
          type="button" 
          className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-md font-semibold transition-all duration-200 hover:shadow-lg hover:scale-105"
          onClick={() => fileInputRef.current.click()}
        >
          Upload File(s)
        </button>
      </div>
    </div>
  );
}; 