import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaSearch,
  FaSort,
  FaSortUp,
  FaSortDown,
  FaChevronLeft,
  FaChevronRight,
  FaInbox,
  FaTimes,
} from "react-icons/fa";

/* ============================================================
   EMBEDDED STYLES
   ============================================================ */
function TableStyles() {
  return (
    <style>{`
      .dt {
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-lg);
        overflow: hidden;
      }

      /* ---------- TOOLBAR ---------- */
      .dt__toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding: 1rem 1.25rem;
        border-bottom: 1px solid var(--sc-border);
        flex-wrap: wrap;
      }

      .dt__search {
        position: relative;
        flex: 1;
        min-width: 220px;
        max-width: 360px;
      }
      .dt__search-icon {
        position: absolute;
        left: 0.875rem;
        top: 50%;
        transform: translateY(-50%);
        color: var(--sc-gray);
        font-size: 0.8125rem;
        pointer-events: none;
      }
      .dt__search-input {
        width: 100%;
        padding: 0.5625rem 2.25rem 0.5625rem 2.25rem;
        border: 1.5px solid var(--sc-border);
        border-radius: var(--sc-radius);
        background: var(--sc-white);
        color: var(--sc-ink);
        font-family: var(--sc-font-body);
        font-size: 0.875rem;
        line-height: 1.5;
        transition: border-color var(--sc-transition), box-shadow var(--sc-transition);
      }
      .dt__search-input:focus {
        outline: none;
        border-color: var(--sc-accent);
        box-shadow: 0 0 0 3px rgba(196, 154, 85, 0.15);
      }
      .dt__search-clear {
        position: absolute;
        right: 0.5rem;
        top: 50%;
        transform: translateY(-50%);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        background: var(--sc-light);
        border: none;
        border-radius: 50%;
        color: var(--sc-gray);
        font-size: 0.625rem;
        cursor: pointer;
        transition: background var(--sc-transition), color var(--sc-transition);
      }
      .dt__search-clear:hover {
        background: var(--sc-accent);
        color: var(--sc-white);
      }

      .dt__toolbar-right {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        flex-shrink: 0;
      }
      .dt__toolbar-info {
        font-size: 0.8125rem;
        color: var(--sc-gray);
        font-weight: 500;
      }
      .dt__toolbar-info strong {
        color: var(--sc-primary);
        font-weight: 700;
      }

      /* ---------- SCROLL WRAPPER ---------- */
      .dt__scroll {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
      }

      /* ---------- TABLE ---------- */
      .dt__table {
        width: 100%;
        border-collapse: collapse;
        min-width: 640px;
      }

      .dt__table thead th {
        padding: 0.875rem 1rem;
        text-align: left;
        font-family: var(--sc-font-body);
        font-size: 0.75rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--sc-gray);
        background: var(--sc-light);
        border-bottom: 1px solid var(--sc-border);
        white-space: nowrap;
        user-select: none;
      }
      .dt__table thead th.dt__th--sortable {
        cursor: pointer;
        transition: color var(--sc-transition);
      }
      .dt__table thead th.dt__th--sortable:hover {
        color: var(--sc-accent);
      }
      .dt__sort-icon {
        display: inline-block;
        margin-left: 0.375rem;
        font-size: 0.6875rem;
        vertical-align: middle;
      }
      .dt__sort-icon--inactive { color: var(--sc-gray-light); }
      .dt__sort-icon--active { color: var(--sc-accent); }

      .dt__table tbody td {
        padding: 0.875rem 1rem;
        font-size: 0.875rem;
        color: var(--sc-ink);
        border-bottom: 1px solid var(--sc-border);
        vertical-align: middle;
      }
      .dt__table tbody tr {
        transition: background var(--sc-transition);
      }
      .dt__table tbody tr:hover {
        background: var(--sc-light);
      }
      .dt__table tbody tr:last-child td {
        border-bottom: none;
      }

      /* ---------- ACTIONS COLUMN ---------- */
      .dt__actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.375rem;
      }
      .dt__action-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        background: var(--sc-light);
        border: none;
        border-radius: var(--sc-radius);
        color: var(--sc-primary);
        font-size: 0.8125rem;
        cursor: pointer;
        transition: background var(--sc-transition), color var(--sc-transition), transform var(--sc-transition);
      }
      .dt__action-btn:hover {
        transform: translateY(-2px);
      }
      .dt__action-btn--edit:hover {
        background: var(--sc-accent);
        color: var(--sc-primary);
      }
      .dt__action-btn--view:hover {
        background: var(--sc-info);
        color: var(--sc-white);
      }
      .dt__action-btn--delete:hover {
        background: var(--sc-danger);
        color: var(--sc-white);
      }
      .dt__action-btn--default:hover {
        background: var(--sc-primary);
        color: var(--sc-white);
      }
      .dt__action-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
        transform: none;
      }

      .dt__th-actions,
      .dt__td-actions {
        text-align: right;
        width: 1%;
        white-space: nowrap;
      }

      /* ---------- EMPTY STATE ---------- */
      .dt__empty {
        padding: 4rem 1rem;
        text-align: center;
        color: var(--sc-gray);
      }
      .dt__empty-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 64px;
        height: 64px;
        margin-bottom: 1rem;
        border-radius: 50%;
        background: var(--sc-light);
        color: var(--sc-gray-light);
        font-size: 1.5rem;
      }
      .dt__empty h4 {
        color: var(--sc-primary);
        font-size: 1.0625rem;
        margin-bottom: 0.375rem;
      }
      .dt__empty p {
        font-size: 0.875rem;
        margin: 0;
        max-width: 320px;
        margin-left: auto;
        margin-right: auto;
      }

      /* ---------- LOADING ---------- */
      .dt__loading {
        padding: 3rem 1rem;
        text-align: center;
      }
      .dt__loader {
        display: inline-block;
        width: 36px;
        height: 36px;
        border: 3px solid var(--sc-border);
        border-top-color: var(--sc-accent);
        border-radius: 50%;
        animation: sc-spin 0.8s linear infinite;
        margin-bottom: 0.75rem;
      }
      @keyframes sc-spin { to { transform: rotate(360deg); } }
      .dt__loading-text {
        font-size: 0.875rem;
        color: var(--sc-gray);
        font-weight: 500;
      }

      /* ---------- PAGINATION ---------- */
      .dt__pagination {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding: 0.875rem 1.25rem;
        border-top: 1px solid var(--sc-border);
        background: var(--sc-light);
        flex-wrap: wrap;
      }
      .dt__pagination-info {
        font-size: 0.8125rem;
        color: var(--sc-gray);
      }
      .dt__pagination-info strong {
        color: var(--sc-primary);
        font-weight: 700;
      }
      .dt__pagination-controls {
        display: flex;
        align-items: center;
        gap: 0.25rem;
      }
      .dt__page-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 34px;
        height: 34px;
        padding: 0 0.5rem;
        background: var(--sc-white);
        border: 1px solid var(--sc-border);
        border-radius: var(--sc-radius-sm);
        color: var(--sc-ink);
        font-family: var(--sc-font-body);
        font-size: 0.8125rem;
        font-weight: 600;
        cursor: pointer;
        transition: all var(--sc-transition);
      }
      .dt__page-btn:hover:not(:disabled):not(.is-active) {
        background: var(--sc-white);
        border-color: var(--sc-accent);
        color: var(--sc-accent);
      }
      .dt__page-btn.is-active {
        background: var(--sc-accent);
        border-color: var(--sc-accent);
        color: var(--sc-primary);
        cursor: default;
      }
      .dt__page-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .dt__page-btn--nav { padding: 0 0.625rem; }
      .dt__page-dots {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 34px;
        height: 34px;
        color: var(--sc-gray);
        font-size: 0.8125rem;
      }

      /* ---------- RESPONSIVE ---------- */
      @media (max-width: 768px) {
        .dt__toolbar {
          padding: 0.875rem 1rem;
        }
        .dt__search {
          min-width: 100%;
          max-width: 100%;
        }
        .dt__toolbar-right {
          width: 100%;
          justify-content: flex-end;
        }
        .dt__pagination {
          padding: 0.75rem 1rem;
        }
        .dt__pagination-info {
          width: 100%;
          text-align: center;
        }
        .dt__pagination-controls {
          margin: 0 auto;
        }
      }
    `}</style>
  );
}

/* ============================================================
   HELPER — compute pagination range
   ============================================================ */
function getPageNumbers(current, total) {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  if (current <= 4) {
    return [1, 2, 3, 4, 5, "…", total];
  }
  if (current >= total - 3) {
    return [1, "…", total - 4, total - 3, total - 2, total - 1, total];
  }
  return [1, "…", current - 1, current, current + 1, "…", total];
}

/* ============================================================
   DATA TABLE
   ------------------------------------------------------------
   Props:
     columns      : [{ key, label, render?, sortable?, align? }]
     data         : array of row objects
     keyField     : unique field per row (default "id")
     actions      : [{ icon, label, onClick(row), variant?, hidden?(row) }]
     searchable   : show search box (default true)
     searchKeys   : fields to search (default = all column keys)
     itemsPerPage : rows per page (default 8)
     loading      : show spinner (default false)
     emptyTitle   : custom empty state heading
     emptyText    : custom empty state text
   ============================================================ */
export default function DataTable({
  columns = [],
  data = [],
  keyField = "id",
  actions = [],
  searchable = true,
  searchKeys,
  itemsPerPage = 8,
  loading = false,
  emptyTitle = "No data found",
  emptyText = "There are no records to display at the moment.",
}) {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc"); // "asc" | "desc"
  const [page, setPage] = useState(1);

  /* Default search keys = all column keys */
  const effectiveSearchKeys = useMemo(
    () => searchKeys || columns.map((c) => c.key),
    [searchKeys, columns]
  );

  /* Filter + sort */
  const processed = useMemo(() => {
    let rows = [...data];

    /* Search */
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      rows = rows.filter((row) =>
        effectiveSearchKeys.some((k) => {
          const val = row[k];
          return val != null && String(val).toLowerCase().includes(q);
        })
      );
    }

    /* Sort */
    if (sortKey) {
      rows.sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];

        /* Numbers sort numerically */
        if (typeof av === "number" && typeof bv === "number") {
          return sortDir === "asc" ? av - bv : bv - av;
        }
        /* Everything else as strings */
        const as = String(av ?? "").toLowerCase();
        const bs = String(bv ?? "").toLowerCase();
        if (as < bs) return sortDir === "asc" ? -1 : 1;
        if (as > bs) return sortDir === "asc" ? 1 : -1;
        return 0;
      });
    }

    return rows;
  }, [data, query, effectiveSearchKeys, sortKey, sortDir]);

  /* Reset to page 1 when data/search changes */
  useEffect(() => {
    setPage(1);
  }, [query, data.length]);

  /* Pagination */
  const totalPages = Math.max(1, Math.ceil(processed.length / itemsPerPage));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * itemsPerPage;
  const pageRows = processed.slice(startIdx, startIdx + itemsPerPage);
  const endIdx = startIdx + pageRows.length;

  /* Sort handler */
  const handleSort = (col) => {
    if (!col.sortable) return;
    if (sortKey === col.key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(col.key);
      setSortDir("asc");
    }
  };

  /* Sort icon */
  const renderSortIcon = (col) => {
    if (!col.sortable) return null;
    if (sortKey !== col.key) {
      return <FaSort className="dt__sort-icon dt__sort-icon--inactive" />;
    }
    return sortDir === "asc" ? (
      <FaSortUp className="dt__sort-icon dt__sort-icon--active" />
    ) : (
      <FaSortDown className="dt__sort-icon dt__sort-icon--active" />
    );
  };

  /* Visible actions for a row */
  const visibleActions = (row) =>
    actions.filter((a) => (a.hidden ? !a.hidden(row) : true));

  /* ---------- RENDER ---------- */
  return (
    <>
      <TableStyles />

      <div className="dt">
        {/* ============ TOOLBAR ============ */}
        {(searchable || processed.length > 0) && !loading && (
          <div className="dt__toolbar">
            {searchable ? (
              <div className="dt__search">
                <FaSearch className="dt__search-icon" />
                <input
                  type="text"
                  className="dt__search-input"
                  placeholder="Search…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search table"
                />
                {query && (
                  <button
                    type="button"
                    className="dt__search-clear"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                  >
                    <FaTimes />
                  </button>
                )}
              </div>
            ) : (
              <div />
            )}

            <div className="dt__toolbar-right">
              <span className="dt__toolbar-info">
                <strong>{processed.length}</strong>{" "}
                {processed.length === 1 ? "result" : "results"}
              </span>
            </div>
          </div>
        )}

        {/* ============ LOADING ============ */}
        {loading ? (
          <div className="dt__loading">
            <div className="dt__loader" />
            <div className="dt__loading-text">Loading data…</div>
          </div>
        ) : processed.length === 0 ? (
          /* ============ EMPTY ============ */
          <div className="dt__empty">
            <div className="dt__empty-icon">
              <FaInbox />
            </div>
            <h4>{query ? "No matching results" : emptyTitle}</h4>
            <p>
              {query
                ? `We couldn't find anything matching "${query}". Try a different search.`
                : emptyText}
            </p>
          </div>
        ) : (
          <>
            {/* ============ TABLE ============ */}
            <div className="dt__scroll">
              <table className="dt__table">
                <thead>
                  <tr>
                    {columns.map((col) => (
                      <th
                        key={col.key}
                        className={
                          col.sortable ? "dt__th--sortable" : undefined
                        }
                        onClick={() => handleSort(col)}
                        style={
                          col.align
                            ? { textAlign: col.align }
                            : undefined
                        }
                      >
                        {col.label}
                        {renderSortIcon(col)}
                      </th>
                    ))}

                    {actions.length > 0 && (
                      <th className="dt__th-actions">Actions</th>
                    )}
                  </tr>
                </thead>

                <tbody>
                  <AnimatePresence mode="popLayout">
                    {pageRows.map((row) => (
                      <motion.tr
                        key={row[keyField]}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.15 }}
                      >
                        {columns.map((col) => (
                          <td
                            key={col.key}
                            style={
                              col.align
                                ? { textAlign: col.align }
                                : undefined
                            }
                          >
                            {col.render
                              ? col.render(row)
                              : row[col.key] ?? "—"}
                          </td>
                        ))}

                        {actions.length > 0 && (
                          <td className="dt__td-actions">
                            <div className="dt__actions">
                              {visibleActions(row).map((action, i) => (
                                <button
                                  key={i}
                                  type="button"
                                  className={`dt__action-btn dt__action-btn--${
                                    action.variant || "default"
                                  }`}
                                  onClick={() => action.onClick(row)}
                                  disabled={action.disabled}
                                  title={action.label}
                                  aria-label={action.label}
                                >
                                  {action.icon}
                                </button>
                              ))}
                            </div>
                          </td>
                        )}
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* ============ PAGINATION ============ */}
            {totalPages > 1 && (
              <div className="dt__pagination">
                <div className="dt__pagination-info">
                  Showing <strong>{startIdx + 1}</strong> to{" "}
                  <strong>{endIdx}</strong> of{" "}
                  <strong>{processed.length}</strong> entries
                </div>

                <div className="dt__pagination-controls">
                  <button
                    type="button"
                    className="dt__page-btn dt__page-btn--nav"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={safePage === 1}
                    aria-label="Previous page"
                  >
                    <FaChevronLeft />
                  </button>

                  {getPageNumbers(safePage, totalPages).map((p, i) =>
                    p === "…" ? (
                      <span key={`dots-${i}`} className="dt__page-dots">
                        …
                      </span>
                    ) : (
                      <button
                        key={p}
                        type="button"
                        className={`dt__page-btn ${
                          p === safePage ? "is-active" : ""
                        }`}
                        onClick={() => setPage(p)}
                        aria-current={p === safePage ? "page" : undefined}
                      >
                        {p}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    className="dt__page-btn dt__page-btn--nav"
                    onClick={() =>
                      setPage((p) => Math.min(totalPages, p + 1))
                    }
                    disabled={safePage === totalPages}
                    aria-label="Next page"
                  >
                    <FaChevronRight />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}