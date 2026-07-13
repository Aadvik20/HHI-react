import { ArrowRightIcon, type LucideIcon } from "lucide-react";

type ServiceCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export default function ServiceCard({
  icon: Icon,
  title,
  description,
}: ServiceCardProps) {
  return (
    <div
      className="
      group
      bg-white
      rounded-3xl
      p-8
      shadow-sm
      border
      border-transparent
      transition-all
      duration-500
      hover:-translate-y-2
      hover:shadow-2xl
      hover:border-emerald-400
      cursor-pointer
      "
    >
      {/* Icon */}
      <div
        className="
        w-16
        h-16
        rounded-2xl
        bg-slate-100
        flex
        items-center
        justify-center
        transition-all
        duration-500
        group-hover:bg-emerald-400
        group-hover:rotate-6
        "
      >
        <Icon
          size={32}
          className="
          text-slate-900
          transition-all
          duration-500
          group-hover:scale-110
          "
        />
      </div>

      {/* Title */}
      <h3 className="mt-6 text-2xl font-bold text-slate-900">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-4 text-slate-500 leading-8">
        {description}
      </p>

      {/* Learn More */}
      <div
        className="
        mt-8
        inline-flex
        items-center
        gap-2
        font-semibold
        text-slate-900
        "
      >
        <span>Learn More</span>

        <ArrowRightIcon
          size={18}
          className="
          transition-all
          duration-500
          group-hover:translate-x-2
          "
        />
      </div>

      {/* Bottom Line */}
      <div
        className="
        mt-6
        h-[3px]
        w-0
        bg-emerald-400
        transition-all
        duration-500
        group-hover:w-full
        "
      />
    </div>
  );
}