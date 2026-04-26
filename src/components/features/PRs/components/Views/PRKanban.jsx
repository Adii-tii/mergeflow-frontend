import { ExternalLink, MessageSquare, GitBranch } from "lucide-react";
import { Link } from "react-router-dom";

/* ──────────────────────────────────────────────
   PR KANBAN VIEW
   Displays PRs as rectangular cards sorted by status
────────────────────────────────────────────── */
function PRKanban({ prs = [] }) {
  if (!prs.length) {
    return (
      <div className="flex h-40 items-center justify-center rounded-2xl border border-divider bg-surface text-sm text-secondary">
        No open pull requests in this repository
      </div>
    );
  }

  // Define Kanban columns
  const columns = [
    { id: "Open", label: "Open", color: "bg-green-500", text: "text-green-400", border: "border-green-500/30" },
    { id: "Draft", label: "Draft", color: "bg-zinc-500", text: "text-zinc-400", border: "border-zinc-500/30" },
    { id: "Blocked", label: "Blocked", color: "bg-amber-500", text: "text-amber-400", border: "border-amber-500/30" },
    { id: "Merged", label: "Merged", color: "bg-purple-500", text: "text-purple-400", border: "border-purple-500/30" },
    { id: "Closed", label: "Closed", color: "bg-red-500", text: "text-red-400", border: "border-red-500/30" },
  ];

  // Group PRs by status
  const groupedPrs = columns.reduce((acc, col) => {
    acc[col.id] = prs.filter((pr) => pr.status === col.id);
    return acc;
  }, {});

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 pt-2 -mx-2 px-2 snap-x">
      {columns.map((col) => {
        const columnPrs = groupedPrs[col.id] || [];
        
        // Skip columns with no PRs to save horizontal space (optional, but good for Kanban)
        // If we want to always show all columns, remove this if statement.
        if (columnPrs.length === 0) return null;

        return (
          <div key={col.id} className="flex-shrink-0 w-80 snap-start flex flex-col gap-3">
            {/* Column Header */}
            <div className={`flex items-center justify-between px-3 py-2 rounded-lg border bg-surface-elev ${col.border}`}>
              <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${col.color}`} />
                <span className="font-semibold text-sm text-primary">{col.label}</span>
              </div>
              <span className="bg-surface px-2 py-0.5 rounded-full text-xs font-medium text-secondary border border-divider">
                {columnPrs.length}
              </span>
            </div>

            {/* Column Cards */}
            <div className="flex flex-col gap-3">
              {columnPrs.map((pr) => (
                <KanbanCard key={pr.id} pr={pr} colorClass={col.color} textClass={col.text} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function KanbanCard({ pr, colorClass, textClass }) {
  return (
    <div className="group relative flex flex-col gap-3 rounded-xl border border-divider bg-surface p-4 transition-all hover:bg-surface-elev hover:border-divider-strong hover:shadow-md cursor-pointer">
      {/* Top row: PR link */}
      <div className="flex items-start justify-end">
        <a
          href={pr.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity hover:text-primary shrink-0 ml-2"
          title="Open in GitHub"
        >
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Title block */}
      <div className="flex items-start justify-between gap-3">
        <Link
          to={`/pull-requests/${pr.id}`}
          state={{ owner: pr.owner, repoName: pr.repoName }}
          className="text-sm font-semibold text-primary group-hover:text-accent transition-colors line-clamp-2 leading-snug flex-1"
        >
          {pr.title}
        </Link>
        <div className="text-[10px] text-secondary whitespace-nowrap pt-0.5 shrink-0">
          {pr.updated}
        </div>
      </div>

      {/* Author and branch block */}
      <div className="flex items-center justify-between text-xs mt-1 pt-3 border-t border-divider">
        {/* Author */}
        <div className="flex items-center gap-2 min-w-0">
          {pr.authorAvatar ? (
             <img src={pr.authorAvatar} alt={pr.author} className="h-5 w-5 rounded-full object-cover shrink-0" />
          ) : (
            <div className="h-5 w-5 rounded-full bg-surface-elev flex items-center justify-center text-[10px] text-primary shrink-0">
               {pr.author?.[0]?.toUpperCase()}
            </div>
          )}
          <span className="text-secondary truncate block">{pr.author}</span>
        </div>

        {/* Comments count */}
        {pr.comments > 0 && (
          <div className="flex items-center gap-1 text-secondary shrink-0 ml-2 bg-surface-elev px-1.5 py-0.5 rounded-full">
            <MessageSquare className="h-3 w-3" />
            <span className="text-[10px]">{pr.comments}</span>
          </div>
        )}
      </div>
      
      {/* Branch block (bottom) */}
      <div className="flex items-center gap-1.5 text-[10px] text-secondary/70 bg-surface-elev/50 p-1.5 rounded mt-1 overflow-hidden">
        <GitBranch className="h-3 w-3 shrink-0" />
        <span className="truncate">{pr.sourceBranch}</span>
        <span className="shrink-0">→</span>
        <span className="truncate">{pr.targetBranch}</span>
      </div>
    </div>
  );
}

export default PRKanban;