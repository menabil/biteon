"use client";

import { useState } from "react";

const formatJoinedDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const AdminUsersManagement = ({ activeTab, users, updateUser, deleteUser }) => {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const handleDeleteUser = (account) => {
    if (
      confirm(
        `Delete ${account.name}'s account (${account.email})? This cannot be undone.`,
      )
    ) {
      deleteUser(account.id);
    }
  };

  const filteredUsers = users.filter((account) => {
    const q = search.toLowerCase().trim();
    const matchesSearch =
      !q ||
      account.name?.toLowerCase().includes(q) ||
      account.email?.toLowerCase().includes(q) ||
      account.phone?.includes(q) ||
      account.id?.toLowerCase().includes(q);

    const matchesRole = roleFilter === "all" || account.role === roleFilter;

    const matchesStatus =
      statusFilter === "all" || (account.status ?? "active") === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <>
      {/* TAB 5: USERS */}
      {activeTab === "users" ? (
        <div className="space-y-6">
          <div className="rounded-3xl border border-(--theme-border) bg-(--theme-surface) shadow-sm dark:border-(--theme-border) dark:bg-(--theme-surface)">
            <div className="border-b border-(--theme-border) p-5 dark:border-(--theme-border) flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-ink dark:text-ink">
                  Registered Users ({users.length})
                </h3>
                <p className="text-xs text-ink-700/60 dark:text-ink/60">
                  Set each member&apos;s permission level and activate or
                  deactivate their account access.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center gap-2 rounded-xl border border-(--theme-border) bg-(--theme-surface) px-3 py-1.5 text-xs text-ink dark:border-(--theme-border) dark:bg-(--theme-surface) dark:text-ink">
                  <i className="ri-search-line text-ink-700/60 dark:text-ink/40" />
                  <input
                    type="text"
                    placeholder="Search name, email, ID..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="bg-transparent outline-none text-xs w-36 sm:w-48 placeholder:text-ink-700/50 dark:placeholder:text-ink/40"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="text-ink-700/50 hover:text-ink dark:text-ink/40"
                    >
                      <i className="ri-close-line" />
                    </button>
                  )}
                </div>

                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="rounded-xl border border-(--theme-border) bg-(--theme-surface) px-3 py-1.5 text-xs font-bold text-ink outline-none dark:border-(--theme-border) dark:bg-(--theme-surface) dark:text-ink"
                >
                  <option value="all">All Permissions</option>
                  <option value="admin">Admin</option>
                  <option value="user">User</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-(--theme-border) bg-(--theme-surface) px-3 py-1.5 text-xs font-bold text-ink outline-none dark:border-(--theme-border) dark:bg-(--theme-surface) dark:text-ink"
                >
                  <option value="all">All Statuses</option>
                  <option value="active">Active</option>
                  <option value="inactive">Deactivated</option>
                </select>

                {(search || roleFilter !== "all" || statusFilter !== "all") && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setRoleFilter("all");
                      setStatusFilter("all");
                    }}
                    className="rounded-xl bg-ink/5 px-2.5 py-1.5 text-xs font-semibold text-rose-500 hover:bg-rose-50 dark:bg-ink/5 dark:hover:bg-ink/10"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-(--theme-border) bg-ink/2 text-xs font-bold uppercase tracking-wider text-ink-700/60 dark:border-(--theme-border) dark:bg-ink/2 dark:text-ink/60">
                  <tr>
                    <th className="px-5 py-4">User</th>
                    <th className="px-5 py-4">Contact</th>
                    <th className="px-5 py-4">Permission</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Joined</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-(--theme-border) dark:divide-(--theme-border)">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-5 py-12 text-center text-xs text-ink-700/60 dark:text-ink/50"
                      >
                        <i className="ri-user-line text-2xl block mb-2" />
                        {users.length === 0
                          ? "No registered users yet."
                          : "No users matched your search or filters."}
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((account) => {
                      const status = account.status ?? "active";
                      return (
                        <tr
                          key={account.id}
                          className="hover:bg-ink/1 dark:hover:bg-ink/1"
                        >
                          <td className="px-5 py-4">
                            <span className="font-mono text-xs font-extrabold text-brand dark:text-brand-300 block">
                              {account.id}
                            </span>
                            <p className="font-bold text-ink dark:text-ink">
                              {account.name}
                            </p>
                          </td>

                          <td className="px-5 py-4">
                            <p className="text-xs text-ink-700/80 dark:text-ink/70">
                              {account.email}
                            </p>
                            {account.phone && (
                              <p className="text-[11px] text-ink-700/50 dark:text-ink/40">
                                {account.phone}
                              </p>
                            )}
                          </td>

                          <td className="px-5 py-4">
                            <select
                              value={account.role}
                              onChange={(e) =>
                                updateUser({
                                  userId: account.id,
                                  role: e.target.value,
                                })
                              }
                              className={`rounded-lg border px-2.5 py-1 text-xs font-bold outline-none transition ${
                                account.role === "admin"
                                  ? "border-brand/30 bg-brand/10 text-brand dark:text-brand-300"
                                  : "border-(--theme-border) bg-(--theme-surface) text-ink-700 dark:text-ink/70"
                              }`}
                            >
                              <option value="admin" className="text-ink">
                                Admin
                              </option>
                              <option value="user" className="text-ink">
                                User
                              </option>
                            </select>
                          </td>

                          <td className="px-5 py-4">
                            <select
                              value={status}
                              onChange={(e) =>
                                updateUser({
                                  userId: account.id,
                                  status: e.target.value,
                                })
                              }
                              className={`rounded-lg border px-2.5 py-1 text-xs font-bold outline-none transition ${
                                status === "active"
                                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                                  : "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-400"
                              }`}
                            >
                              <option value="active" className="text-ink">
                                Active
                              </option>
                              <option value="inactive" className="text-ink">
                                Deactivated
                              </option>
                            </select>
                          </td>

                          <td className="px-5 py-4 text-xs text-ink-700/70 dark:text-ink/60">
                            {formatJoinedDate(account.createdAt)}
                          </td>

                          <td className="px-5 py-4">
                            <button
                              type="button"
                              onClick={() => handleDeleteUser(account)}
                              title="Delete user"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 text-xs font-bold text-rose-700 transition hover:bg-rose-500/20 dark:text-rose-400"
                            >
                              <i className="ri-delete-bin-6-line" /> Delete
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};

export default AdminUsersManagement;
