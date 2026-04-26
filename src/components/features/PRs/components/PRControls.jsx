import LifecycleFilters from "../../../landingPageComponents/LifecycleFilters";

import { RefreshCw } from "lucide-react";

function PRControls({ view, setView, filter, setFilter, search, setSearch, sort, setSort, onRefresh, refreshing }) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between pt-2 pb-2">
      <LifecycleFilters active={filter} onChange={setFilter} />

      <div className="flex items-center gap-2">
        {/* Search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search PRs..."
          className="w-56 rounded-md border border-divider bg-surface px-3 py-1.5 text-sm text-primary placeholder:text-secondary outline-none"
        />

        {/* Sort */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="rounded-md border border-divider bg-surface px-2 py-1.5 text-sm text-primary"
        >
          <option value="updated">Recently updated</option>
          <option value="created">Recently created</option>
          <option value="reviews">Review status</option>
        </select>

        {/* Refresh */}
        {onRefresh && (
          <button
            onClick={onRefresh}
            disabled={refreshing}
            title="Refresh pull requests"
            className="flex items-center justify-center rounded-md border border-divider px-3 py-1.5 text-secondary hover:bg-hover hover:text-primary transition-colors disabled:opacity-40"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
          </button>
        )}

        {/* View toggle */}
        <div className="ml-2 flex rounded-md border border-divider overflow-hidden">
          <button
            onClick={() => setView("table")}
            className={`px-3 py-1.5 text-sm ${view === "table"
              ? "bg-selected text-primary"
              : "text-secondary hover:bg-hover"
              }`}
          >
            Table
          </button>
          <button
            onClick={() => setView("kanban")}
            className={`px-3 py-1.5 text-sm ${view === "kanban"
                ? "bg-selected text-primary"
                : "text-secondary hover:bg-hover"
              }`}
          >
            Kanban
          </button>
        </div>
      </div>
    </div>
  );
}

export default PRControls;