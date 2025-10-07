import { IconType } from "react-icons";

interface ServiceCardInterFace {
  title: string;
  subs: string;
  icon: IconType;
}

function ServicesCard({ title, subs, icon: Icon }: ServiceCardInterFace) {
  return (
    <div className="bg-white rounded-xl px-6 py-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="flex items-center gap-5">
        <div className="bg-orange/10 p-3 rounded-lg">
          <Icon className="size-8 text-orange" />
        </div>
        <div>
          <h1 className="text-xl text-blue-950 font-bold mb-1">{title}</h1>
          <h2 className="text-gray-600 text-sm">{subs}</h2>
        </div>
      </div>
    </div>
  );
}

export default ServicesCard;
