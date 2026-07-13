import type { LucideIcon } from "lucide-react";

interface MethodologyCardProps {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function MethodologyCard({
  number,
  title,
  description,
  icon: Icon,
}: MethodologyCardProps) {
  return (
    <div
      className="
      group
      relative
      overflow-hidden
      rounded-[26px]
      bg-white
      p-8
      border
      border-slate-200
      shadow-lg
      transition-all
      duration-500
      hover:-translate-y-2
      hover:shadow-2xl
      hover:border-[#e07234]
      "
    >
      {/* Background Decoration */}

      <div
        className="
        absolute
        -right-10
        -bottom-10
        w-40
        h-40
        rounded-full
        bg-green-50
        opacity-40
        transition-all
        duration-500
        group-hover:scale-125
        "
      />

      {/* Top */}

      <div className="flex items-center gap-5 mb-8">

        <div
          className="
          w-16
          h-16
          rounded-2xl
          bg-[#fdf2eb]
          flex
          items-center
          justify-center
          transition
          group-hover:bg-[#e07234]
          "
        >
          <Icon
            size={32}
            className="text-[#e07234] group-hover:text-white"
          />
        </div>

        <div
          className="
          w-12
          h-12
          rounded-full
          bg-[#fdf2eb]
          flex
          items-center
          justify-center
          font-bold
          text-[#e07234]
          "
        >
          {number}
        </div>

      </div>

      {/* Title */}

      <h3 className="text-3xl font-bold text-slate-900 leading-tight">
        {title}
      </h3>

      <div className="w-16 h-1 bg-[#e07234] rounded-full mt-5 mb-6" />

      {/* Description */}

      <p className="text-slate-600 leading-8 text-lg">
        {description}
      </p>
    </div>
  );
}