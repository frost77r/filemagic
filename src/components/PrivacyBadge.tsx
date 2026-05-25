import { ShieldCheck, UserX, Globe } from "lucide-react";

interface PrivacyBadgeProps {
  localProcessing?: boolean;
}

export default function PrivacyBadge({ localProcessing = true }: PrivacyBadgeProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3 sm:gap-6 mt-6 mb-8 text-sm font-medium">
      {localProcessing && (
        <div className="flex items-center gap-1.5 text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-3 py-1.5 rounded-full border border-green-100 dark:border-green-800">
          <ShieldCheck className="w-4 h-4" />
          <span>Local processing</span>
        </div>
      )}
      <div className="flex items-center gap-1.5 text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-full border border-blue-100 dark:border-blue-800">
        <UserX className="w-4 h-4" />
        <span>No sign-up</span>
      </div>
      <div className="flex items-center gap-1.5 text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20 px-3 py-1.5 rounded-full border border-purple-100 dark:border-purple-800">
        <Globe className="w-4 h-4" />
        <span>Browser-based</span>
      </div>
    </div>
  );
}
