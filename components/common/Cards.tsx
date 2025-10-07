import { IconType } from "react-icons";

interface CardProps {
  title: string;
  description: string;
  color: string;
  icon: IconType;
}

function Card({ title, description, color, icon: Icon }: CardProps) {
  return (
    <div className="relative rounded-2xl pt-24 px-8 pb-8 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white">
      <div
        className={`absolute -top-10 left-1/2 -translate-x-1/2 ${color} w-20 h-20 flex items-center justify-center rounded-2xl shadow-lg`}
      >
        <Icon className="size-10 text-white" />
      </div>
      <h1 className="text-2xl font-bold text-blue-950 mb-3">{title}</h1>
      <p className="text-base leading-relaxed text-gray-600">{description}</p>
    </div>
  );
}

export default Card;
