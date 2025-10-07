interface AppButtonProps {
  title: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  disabled?: boolean;
}

function AppButton({
  title,
  onClick,
  variant = "primary",
  disabled = false,
}: AppButtonProps) {
  const baseStyles =
    "px-6 py-2.5 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";
  const variantStyles =
    variant === "primary"
      ? "bg-blue-950 text-white hover:bg-blue-900 active:scale-95"
      : "bg-gray-200 text-blue-950 hover:bg-gray-300 active:scale-95";

  return (
    <div className="my-4">
      <button
        onClick={onClick}
        disabled={disabled}
        className={`${baseStyles} ${variantStyles}`}
      >
        {title}
      </button>
    </div>
  );
}

export default AppButton;
