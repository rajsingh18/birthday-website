"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Heart,
  MessageSquareHeart,
  Users,
  Clock,
  Search,
  RefreshCw,
  LogOut,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Eye,
  X,
  Inbox,
} from "lucide-react";

interface Wish {
  id: string;
  name: string;
  message: string;
  created_at: string;
  heart_count: number;
}

interface Stats {
  totalWishes: number;
  totalHeartClicks: number;
  uniqueContributors: number;
  latestWishAt: string | null;
}

const PAGE_SIZE = 8;

function formatISTDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

function formatISTTime(iso: string) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(new Date(iso));
}

export default function AdminDashboardPage() {
  const [authState, setAuthState] = useState<"checking" | "unauthenticated" | "authenticated">("checking");
  const [adminId, setAdminId] = useState("admin");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [wishes, setWishes] = useState<Wish[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalWishes: 0,
    totalHeartClicks: 0,
    uniqueContributors: 0,
    latestWishAt: null,
  });
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedWish, setSelectedWish] = useState<Wish | null>(null);

  const fetchWishes = useCallback(async (isManual = false) => {
    if (isManual) setRefreshing(true);
    try {
      const res = await fetch("/api/admin/wishes", { cache: "no-store" });
      if (res.status === 401 || res.status === 403) {
        setAuthState("unauthenticated");
        return;
      }
      if (!res.ok) return;
      const data = await res.json();
      setWishes(data.wishes || []);
      setStats(
        data.stats || {
          totalWishes: 0,
          totalHeartClicks: 0,
          uniqueContributors: 0,
          latestWishAt: null,
        }
      );
      setAuthState("authenticated");
    } catch {
      // Keep current state on transient network failure
    } finally {
      if (isManual) setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchWishes(false);
  }, [fetchWishes]);

  // Auto-refresh every 10 seconds while authenticated
  useEffect(() => {
    if (authState !== "authenticated") return;
    const interval = setInterval(() => {
      fetchWishes(false);
    }, 10000);
    return () => clearInterval(interval);
  }, [authState, fetchWishes]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminId, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Login failed.");
        return;
      }
      setPassword("");
      await fetchWishes(false);
    } catch {
      setLoginError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setWishes([]);
    setAuthState("unauthenticated");
  };

  const filteredWishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return wishes;
    return wishes.filter((w) => w.name.toLowerCase().includes(q));
  }, [wishes, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredWishes.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedWishes = filteredWishes.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  if (authState === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="glass-card rounded-3xl p-8 text-center">
          <RefreshCw className="mx-auto h-8 w-8 animate-spin text-purple-400" />
          <p className="mt-3 text-sm text-slate-300">Verifying admin session...</p>
        </div>
      </div>
    );
  }

  if (authState === "unauthenticated") {
    return (
      <div className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden">
        <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-[420px] w-[420px] rounded-full bg-purple-600/20 blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full max-w-md glass-card rounded-3xl p-7 sm:p-9 border border-purple-400/25"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30 mb-5">
            <ShieldCheck className="h-7 w-7" />
          </div>

          <h1 className="text-center font-display text-2xl sm:text-3xl font-bold text-white">
            Admin Dashboard
          </h1>
          <p className="mt-2 text-center text-sm text-slate-400">
            Sign in to view private 17th birthday wishes.
          </p>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="admin-id"
                className="block text-xs font-semibold uppercase tracking-wider text-purple-200 mb-1.5"
              >
                Admin ID
              </label>
              <input
                id="admin-id"
                type="text"
                required
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                placeholder="admin"
                className="w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/25"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-purple-200 mb-1.5"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password..."
                className="w-full rounded-2xl border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500/25"
              />
            </div>

            {loginError && (
              <p
                role="alert"
                className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-200"
              >
                {loginError}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/30 transition hover:opacity-95 disabled:opacity-60 cursor-pointer"
            >
              {loggingIn ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Birthday Website
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-purple-200 uppercase">
              <ShieldCheck className="h-3.5 w-3.5 text-purple-300" />
              Private Admin Vault
            </div>
            <h1 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-white">
              Birthday Wishes Dashboard
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              All timestamps shown in Asia/Kolkata (IST) • Auto-refreshes every 10s
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs sm:text-sm font-medium text-slate-200 transition hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4" />
              Main Site
            </Link>
            <button
              type="button"
              onClick={() => fetchWishes(true)}
              className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/15 px-4 py-2 text-xs sm:text-sm font-medium text-purple-200 transition hover:bg-purple-500/25 cursor-pointer"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-500/15 px-4 py-2 text-xs sm:text-sm font-medium text-rose-200 transition hover:bg-rose-500/25 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          <div className="glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-3 sm:gap-4">
            <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-400/30">
              <MessageSquareHeart className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-400 truncate">
                Total Wishes
              </p>
              <p className="mt-0.5 font-display text-xl sm:text-3xl font-bold text-white">
                {stats.totalWishes}
              </p>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-3 sm:gap-4">
            <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-pink-500/20 text-pink-300 border border-pink-400/30">
              <Heart className="h-5 w-5 sm:h-6 sm:w-6 fill-pink-400/40" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-400 truncate">
                Heart Clicks
              </p>
              <p className="mt-0.5 font-display text-xl sm:text-3xl font-bold text-white">
                {stats.totalHeartClicks}
              </p>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-3 sm:gap-4">
            <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-500/20 text-blue-300 border border-blue-400/30">
              <Users className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-400 truncate">
                Contributors
              </p>
              <p className="mt-0.5 font-display text-xl sm:text-3xl font-bold text-white">
                {stats.uniqueContributors}
              </p>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4 sm:p-5 flex items-center gap-3 sm:gap-4">
            <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-300 border border-amber-400/30">
              <Clock className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-slate-400 truncate">
                Latest Wish
              </p>
              <p className="mt-0.5 font-display text-xs sm:text-base font-bold text-white truncate">
                {stats.latestWishAt
                  ? `${formatISTDate(stats.latestWishAt)}`
                  : "None yet"}
              </p>
              {stats.latestWishAt && (
                <p className="font-mono text-[10px] sm:text-xs text-slate-400 truncate">
                  {formatISTTime(stats.latestWishAt)}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Search + Table */}
        <div className="mt-8 glass-card rounded-3xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6 border-b border-white/10">
            <h2 className="font-display text-lg sm:text-xl font-bold text-white">
              Submitted Wishes ({filteredWishes.length})
            </h2>

            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by contributor name..."
                className="w-full rounded-full border border-white/15 bg-black/35 pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:border-purple-400 focus:outline-none"
              />
            </div>
          </div>

          {filteredWishes.length === 0 ? (
            <div className="py-16 px-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-400 mb-4">
                <Inbox className="h-7 w-7" />
              </div>
              <p className="font-display text-lg font-semibold text-white">
                {searchQuery ? "No matching wishes found" : "No birthday wishes yet"}
              </p>
              <p className="mt-1 text-sm text-slate-400">
                {searchQuery
                  ? "Try clearing your search filter."
                  : "Submitted wishes will appear here automatically."}
              </p>
            </div>
          ) : (
            <>
              {/* Mobile Card View */}
              <div className="md:hidden divide-y divide-white/10">
                {paginatedWishes.map((wish, index) => {
                  const serialNumber = (safePage - 1) * PAGE_SIZE + index + 1;
                  return (
                    <div key={wish.id} className="p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-xs text-slate-400">
                            {serialNumber}.
                          </span>
                          <span className="font-semibold text-white truncate">
                            {wish.name}
                          </span>
                        </div>
                        <span className="shrink-0 inline-flex items-center gap-1 rounded-full border border-pink-400/30 bg-pink-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-pink-200">
                          ❤️ {wish.heart_count}
                        </span>
                      </div>

                      <p className="text-sm text-slate-300 line-clamp-3 leading-relaxed">
                        {wish.message}
                      </p>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="font-mono text-[11px] text-slate-400">
                          {formatISTDate(wish.created_at)} •{" "}
                          {formatISTTime(wish.created_at)}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedWish(wish)}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-purple-200 hover:bg-purple-500/20 cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          View
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/[0.03] text-xs font-mono uppercase tracking-wider text-slate-400">
                      <th className="py-3.5 px-4 sm:px-6">#</th>
                      <th className="py-3.5 px-4">Name</th>
                      <th className="py-3.5 px-4">Message</th>
                      <th className="py-3.5 px-4 whitespace-nowrap">Date (IST)</th>
                      <th className="py-3.5 px-4 whitespace-nowrap">Time (IST)</th>
                      <th className="py-3.5 px-4 sm:px-6 text-right whitespace-nowrap">
                        Heart Clicks
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-sm">
                    {paginatedWishes.map((wish, index) => {
                      const serialNumber = (safePage - 1) * PAGE_SIZE + index + 1;
                      return (
                        <tr
                          key={wish.id}
                          className="transition-colors hover:bg-white/[0.03]"
                        >
                          <td className="py-4 px-4 sm:px-6 font-mono text-slate-400">
                            {serialNumber}
                          </td>
                          <td className="py-4 px-4 font-semibold text-white whitespace-nowrap">
                            {wish.name}
                          </td>
                          <td className="py-4 px-4 text-slate-300 max-w-md">
                            <div className="flex items-start justify-between gap-3">
                              <p className="line-clamp-2 leading-relaxed">
                                {wish.message}
                              </p>
                              <button
                                type="button"
                                onClick={() => setSelectedWish(wish)}
                                aria-label={`View full message from ${wish.name}`}
                                className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-purple-200 hover:bg-purple-500/20 cursor-pointer"
                              >
                                <Eye className="h-3.5 w-3.5" />
                                View
                              </button>
                            </div>
                          </td>
                          <td className="py-4 px-4 font-mono text-xs text-slate-300 whitespace-nowrap">
                            {formatISTDate(wish.created_at)}
                          </td>
                          <td className="py-4 px-4 font-mono text-xs text-slate-400 whitespace-nowrap">
                            {formatISTTime(wish.created_at)}
                          </td>
                          <td className="py-4 px-4 sm:px-6 text-right whitespace-nowrap">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-400/30 bg-pink-500/15 px-3 py-1 font-mono text-xs font-semibold text-pink-200">
                              ❤️ {wish.heart_count}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* Pagination */}
          {filteredWishes.length > PAGE_SIZE && (
            <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-t border-white/10 text-xs sm:text-sm text-slate-400">
              <span>
                Page {safePage} of {totalPages}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-slate-200 disabled:opacity-40 hover:bg-white/10 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-slate-200 disabled:opacity-40 hover:bg-white/10 cursor-pointer"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Complete Message Modal */}
      <AnimatePresence>
        {selectedWish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedWish(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg glass-card rounded-3xl p-6 sm:p-8 border border-purple-400/30"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-purple-300">
                    Birthday Wish From
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {selectedWish.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedWish(null)}
                  aria-label="Close message"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 hover:bg-white/15 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-5 whitespace-pre-wrap text-base leading-relaxed text-slate-200 bg-black/30 rounded-2xl p-5 border border-white/10">
                {selectedWish.message}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-slate-400">
                <span>
                  {formatISTDate(selectedWish.created_at)} •{" "}
                  {formatISTTime(selectedWish.created_at)} IST
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-400/30 bg-pink-500/15 px-3 py-1 text-pink-200">
                  ❤️ {selectedWish.heart_count} clicks
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
