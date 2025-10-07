interface AppInputInterface {
  label: string;
  name: string;
  readonly: boolean;
  isDigit?: boolean;
  isBody?: boolean;
  value?: string;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
}

function AppInput({
  label,
  name,
  readonly,
  isDigit = true,
  isBody = false,
  value,
  onChange,
}: AppInputInterface) {
  const inputClasses =
    "border border-gray-300 px-4 py-2.5 md:w-[80%] w-full rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed";

  return (
    <div className="py-4">
      <label
        className="block text-sm font-medium text-gray-700 mb-2"
        htmlFor={name}
      >
        {label}
      </label>
      {!isBody ? (
        <input
          className={inputClasses}
          id={name}
          name={name}
          placeholder={label}
          type={isDigit ? "number" : "password"}
          readOnly={readonly}
          disabled={readonly}
          value={value}
          onChange={onChange}
        />
      ) : (
        <textarea
          className={`${inputClasses} min-h-[120px] resize-y`}
          id={name}
          name={name}
          placeholder={label}
          readOnly={readonly}
          disabled={readonly}
          value={value}
          onChange={onChange}
        />
      )}
    </div>
  );
}

export default AppInput;
