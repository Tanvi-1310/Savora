import type { LucideIcon } from "lucide-react";
import { Clock } from "lucide-react";

interface AdminPlaceholderProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
}

function AdminPlaceholder({
  title,
  description = "This module is currently under development and will be available soon.",
  icon: Icon = Clock,
}: AdminPlaceholderProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 sm:p-12 text-center max-w-2xl mx-auto mt-6">
      <div className="w-14 h-14 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center mx-auto">
        <Icon size={28} />
      </div>

      <span className="inline-block mt-5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide bg-orange-100 text-orange-700">
        Coming Soon
      </span>

      <h2 className="text-2xl font-bold text-gray-900 mt-4">{title}</h2>

      <p className="text-gray-500 mt-2 text-sm sm:text-base">{description}</p>
    </div>
  );
}

export default AdminPlaceholder;
