import { Settings } from "lucide-react";

interface DevSettingsLinkProps {
  onNavigate?: (page: string) => void;
}

/**
 * Temporary component to access Settings page
 * Remove this from production or add authentication
 */
export function DevSettingsLink({ onNavigate }: DevSettingsLinkProps) {
  return (
    <button
      onClick={() => onNavigate?.("settings")}
      className="fixed bottom-4 right-4 bg-purple-600 text-white p-3 rounded-full shadow-lg hover:bg-purple-700 transition-all z-50 flex items-center gap-2"
      title="Admin Settings"
    >
      <Settings className="h-5 w-5" />
      <span className="hidden md:inline text-sm">Settings</span>
    </button>
  );
}