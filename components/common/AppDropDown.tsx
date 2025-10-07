import { ChangeEventHandler } from "react";
import { Options } from "@/types/app-types";

interface AppDropdownInterface {
  handleOptionChange?: ChangeEventHandler<HTMLSelectElement>;
  selectedOption?: string;
  title: string;
  options: Array<Options>;
}

function AppDropDown({
  handleOptionChange,
  selectedOption,
  title,
  options,
}: AppDropdownInterface) {
  return (
    <div className="py-3">
      <label
        htmlFor={`dropdown-${title}`}
        className="block text-sm font-medium text-gray-700 mb-2"
      >
        {title}
      </label>
      <select
        id={`dropdown-${title}`}
        onChange={handleOptionChange}
        value={selectedOption}
        className="border rounded-lg border-gray-300 md:w-[80%] w-full px-4 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer"
      >
        {options.map((option, index) => (
          <option key={index} value={option.value}>
            {option.title}
          </option>
        ))}
      </select>
    </div>
  );
}

export default AppDropDown;
