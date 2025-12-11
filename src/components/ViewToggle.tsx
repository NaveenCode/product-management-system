import type { ViewMode } from "../types";

interface ViewToggleProps {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
}

export function ViewToggle({ currentView, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex gap-2">
      <button
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          currentView === "list"
            ? "bg-blue-500 text-white"
            : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
        }`}
        onClick={() => onViewChange("list")}
        title="List View"
      >
        ☰ List
      </button>
      <button
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
          currentView === "card"
            ? "bg-blue-500 text-white"
            : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
        }`}
        onClick={() => onViewChange("card")}
        title="Card View"
      >
        ⊞ Card
      </button>
    </div>
  );
}
