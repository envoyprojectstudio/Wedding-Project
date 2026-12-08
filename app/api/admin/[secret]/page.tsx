
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Suspense } from "react";

type Rsvp = {
    id: string;
    name: string;
    email: string;
    attending: boolean;
    message: string | null;
    created_at: string;
    updated_at: string | null;
};

type DashboardData = {
    summary: {
        total: number;
        attending: number;
        notAttending: number;
    };
    rsvps: Rsvp[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasPreviousPage: boolean;
        hasNextPage: boolean;
    };
};

function DashboardContent() {
    const params = useParams<{ secret: string }>();
    const secret = params.secret;

    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [filter, setFilter] = useState("all");
    const [page, setPage] = useState(1);

    // Debounce search to avoid requesting the API on every keystroke
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search.trim());
            setPage(1);
        }, 350);

        return () => clearTimeout(timer);
    }, [search]);

    // Load RSVP records whenever page, search, or filter changes
    useEffect(() => {
        const controller = new AbortController();

        async function loadRsvps() {
            setLoading(true);
            setError("");

            try {
                const query = new URLSearchParams({
                    page: String(page),
                    limit: "10",
                    search: debouncedSearch,
                    attendance:
                        filter === "declined" ? "not-attending" : filter,
                });

                const response = await fetch(
                    `/api/admin/${encodeURIComponent(secret)}/rsvps?${query.toString()}`,
                    {
                        cache: "no-store",
                        signal: controller.signal,
                    }
                );

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(
                        result.error || "Could not load dashboard."
                    );
                }

                setData(result);
            } catch (err) {
                if (err instanceof Error && err.name !== "AbortError") {
                    setError(err.message || "Something went wrong.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        if (secret) {
            loadRsvps();
        }

        return () => controller.abort();
    }, [secret, page, debouncedSearch, filter]);

    function handleFilterChange(value: string) {
        setFilter(value);
        setPage(1);
    }

    function refreshDashboard() {
        // Reload the current page and its latest data
        setData(null);
        setPage((current) => current);
        window.location.reload();
    }

    if (loading && !data) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-[#fff8ef]">
                Loading dashboard...
            </main>
        );
    }

    if (error && !data) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-[#fff8ef] p-6">
                <p className="text-red-600">
                    {error || "Could not load dashboard."}
                </p>
            </main>
        );
    }

    if (!data) return null;

    const pagination = data.pagination;

    const firstRecord =
        pagination.total === 0
            ? 0
            : (pagination.page - 1) * pagination.limit + 1;

    const lastRecord = Math.min(
        pagination.page * pagination.limit,
        pagination.total
    );

    return (
        <main className="min-h-screen bg-[#fff8ef] px-4 py-10 sm:px-8">
            <div className="mx-auto max-w-6xl">

                <header className="mb-10">
                    <p className="mb-2 text-sm uppercase tracking-[0.25em] text-[#a87956]">
                        Wedding Celebration
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <h1 className="font-serif text-4xl text-[#79513a]">
                            RSVP Dashboard
                        </h1>

                        <button
                            onClick={refreshDashboard}
                            disabled={loading}
                            className="rounded-lg border border-[#c9a68c] px-5 py-2 text-sm text-[#79513a] transition hover:bg-[#f8eee4] disabled:opacity-50"
                        >
                            ↻ Refresh Responses
                        </button>
                    </div>

                    <p className="mt-2 text-[#8b7463]">
                        Manage and view your guests' responses.
                    </p>
                </header>

                {/* Summary cards */}
                <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-[#eadbcf] bg-white p-6">
                        <p className="text-sm text-[#8b7463]">Total Responses</p>
                        <h2 className="mt-2 text-3xl font-semibold text-[#79513a]">
                            {data.summary.total}
                        </h2>
                    </div>

                    <div className="rounded-xl border border-[#eadbcf] bg-white p-6">
                        <p className="text-sm text-[#8b7463]">Attending</p>
                        <h2 className="mt-2 text-3xl font-semibold text-green-700">
                            {data.summary.attending}
                        </h2>
                    </div>

                    <div className="rounded-xl border border-[#eadbcf] bg-white p-6">
                        <p className="text-sm text-[#8b7463]">Not Attending</p>
                        <h2 className="mt-2 text-3xl font-semibold text-red-700">
                            {data.summary.notAttending}
                        </h2>
                    </div>
                </section>

                {/* Guest list */}
                <section className="rounded-xl border border-[#eadbcf] bg-white p-5 sm:p-7">
                    <div className="mb-6">
                        <h2 className="font-serif text-2xl text-[#79513a]">
                            Guest Responses
                        </h2>

                        <p className="mt-1 text-sm text-[#8b7463]">
                            View and search your submitted RSVPs.
                        </p>
                    </div>

                    {/* Search and filter */}
                    <div className="mb-6 flex flex-col gap-3 sm:flex-row">
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-lg border border-[#eadbcf] px-4 py-3 outline-none focus:border-[#a87956]"
                        />

                        <select
                            value={filter}
                            onChange={(e) => handleFilterChange(e.target.value)}
                            className="rounded-lg border border-[#eadbcf] bg-white px-4 py-3 outline-none focus:border-[#a87956]"
                        >
                            <option value="all">All responses</option>
                            <option value="attending">Attending</option>
                            <option value="declined">Not attending</option>
                        </select>
                    </div>

                    {error && (
                        <p className="mb-4 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    {loading && (
                        <p className="mb-4 text-sm text-[#a87956]">
                            Updating guest list...
                        </p>
                    )}

                    {/* Table */}
                    {/* Table */}
                    <div className="mb-2 flex items-center justify-between sm:hidden">
                        <p className="text-xs text-[#a87956]">
                            ← Swipe to view all guest details →
                        </p>
                        <span className="text-xs text-[#a87956]">
                            Scroll
                        </span>
                    </div>

                    <div className="overflow-x-scroll admin-table-scroll">
                        <table className="w-full min-w-[850px] text-left text-sm">
                            <thead>
                                <tr className="border-b border-[#eadbcf] text-[#8b7463]">
                                    <th className="px-3 py-4 font-medium">Guest Name</th>
                                    <th className="px-3 py-4 font-medium">Email</th>
                                    <th className="px-3 py-4 font-medium">Attendance</th>
                                    <th className="px-3 py-4 font-medium">Message</th>
                                    <th className="px-3 py-4 font-medium">Submitted</th>
                                </tr>
                            </thead>

                            <tbody>
                                {data.rsvps.map((rsvp) => (
                                    <tr
                                        key={rsvp.id}
                                        className="border-b border-[#f1e8df] last:border-0"
                                    >
                                        <td className="px-3 py-4 font-medium text-[#79513a]">
                                            {rsvp.name}
                                        </td>

                                        <td className="px-3 py-4 text-[#8b7463]">
                                            {rsvp.email}
                                        </td>

                                        <td className="px-3 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-medium ${rsvp.attending
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {rsvp.attending
                                                    ? "Attending"
                                                    : "Not attending"}
                                            </span>
                                        </td>

                                        {/* Scrollable message */}
                                        <td className="px-3 py-4">
                                            <div className="max-h-24 w-48 overflow-y-auto whitespace-pre-wrap break-words rounded-md bg-[#fff8ef] p-2 text-[#8b7463]">
                                                {rsvp.message || "—"}
                                            </div>
                                        </td>

                                        <td className="whitespace-nowrap px-3 py-4 text-[#8b7463]">
                                            {new Date(
                                                rsvp.created_at
                                            ).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}

                                {data.rsvps.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="px-3 py-10 text-center text-[#8b7463]"
                                        >
                                            No matching guests found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination information */}
                    <div className="mt-5 flex flex-col gap-4 border-t border-[#eadbcf] pt-5 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-[#8b7463]">
                            Showing {firstRecord}–{lastRecord} of {pagination.total} responses
                        </p>

                        {/* Pagination controls */}
                        <div className="flex items-center justify-between gap-3 sm:justify-end">
                            <button
                                onClick={() => setPage((current) => current - 1)}
                                disabled={!pagination.hasPreviousPage || loading}
                                className="rounded-lg border border-[#c9a68c] px-4 py-2 text-sm text-[#79513a] transition hover:bg-[#f8eee4] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Previous
                            </button>

                            <span className="whitespace-nowrap text-sm text-[#79513a]">
                                Page {pagination.page} of {pagination.totalPages}
                            </span>

                            <button
                                onClick={() => setPage((current) => current + 1)}
                                disabled={!pagination.hasNextPage || loading}
                                className="rounded-lg border border-[#c9a68c] px-4 py-2 text-sm text-[#79513a] transition hover:bg-[#f8eee4] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                </section>

            </div>
        </main>
    );
}

export default function AdminDashboardPage() {
    return (
        <Suspense
            fallback={
                <main className="min-h-screen flex items-center justify-center bg-[#fff8ef]">
                    Loading dashboard...
                </main>
            }
        >
            <DashboardContent />
        </Suspense>
    );
}
