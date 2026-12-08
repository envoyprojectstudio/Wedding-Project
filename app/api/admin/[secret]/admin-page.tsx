
"use client";

import { useCallback, useEffect, useState, Suspense } from "react";
import { useParams } from "next/navigation";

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
    const [filter, setFilter] = useState("all");

    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(10);

    const loadRsvps = useCallback(async () => {
        if (!secret) return;

        try {
            setLoading(true);
            setError("");

            const query = new URLSearchParams({
                page: String(page),
                limit: String(limit),
                search,
                attendance:
                    filter === "declined"
                        ? "not-attending"
                        : filter,
            });

            const response = await fetch(
                `/api/admin/${encodeURIComponent(secret)}/rsvps?${query}`,
                { cache: "no-store" }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.error || "Could not load dashboard."
                );
            }

            setData(result);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Something went wrong."
            );
        } finally {
            setLoading(false);
        }
    }, [secret, page, limit, search, filter]);

    useEffect(() => {
        loadRsvps();
    }, [loadRsvps]);

    function handleSearch(value: string) {
        setSearch(value);
        setPage(1);
    }

    function handleFilter(value: string) {
        setFilter(value);
        setPage(1);
    }

    function handleLimit(value: number) {
        setLimit(value);
        setPage(1);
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
                <p className="text-red-600">{error}</p>
            </main>
        );
    }

    if (!data) return null;

    const pagination = data.pagination;

    const getPageNumbers = () => {
        const total = pagination.totalPages;
        const current = pagination.page;

        const start = Math.max(1, current - 2);
        const end = Math.min(total, current + 2);

        return Array.from(
            { length: end - start + 1 },
            (_, index) => start + index
        );
    };

    return (
        <main className="min-h-screen bg-[#fff8ef] px-4 py-10 sm:px-8">
            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <header className="mb-10">
                    <p className="mb-2 text-sm uppercase tracking-[0.25em] text-[#a87956]">
                        Wedding Celebration
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <h1 className="font-serif text-4xl text-[#79513a]">
                            RSVP Dashboard
                        </h1>

                        <button
                            onClick={loadRsvps}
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
                        <p className="text-sm text-[#8b7463]">
                            Total Responses
                        </p>
                        <h2 className="mt-2 text-3xl font-semibold text-[#79513a]">
                            {data.summary.total}
                        </h2>
                    </div>

                    <div className="rounded-xl border border-[#eadbcf] bg-white p-6">
                        <p className="text-sm text-[#8b7463]">
                            Attending
                        </p>
                        <h2 className="mt-2 text-3xl font-semibold text-green-700">
                            {data.summary.attending}
                        </h2>
                    </div>

                    <div className="rounded-xl border border-[#eadbcf] bg-white p-6">
                        <p className="text-sm text-[#8b7463]">
                            Not Attending
                        </p>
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

                    {/* Search and filters */}
                    <div className="mb-6 flex flex-col gap-3 sm:flex-row">

                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={search}
                            onChange={(e) => handleSearch(e.target.value)}
                            className="w-full rounded-lg border border-[#eadbcf] px-4 py-3 outline-none focus:border-[#a87956]"
                        />

                        <select
                            value={filter}
                            onChange={(e) => handleFilter(e.target.value)}
                            className="rounded-lg border border-[#eadbcf] bg-white px-4 py-3 outline-none focus:border-[#a87956]"
                        >
                            <option value="all">All responses</option>
                            <option value="attending">Attending</option>
                            <option value="declined">Not attending</option>
                        </select>

                        <select
                            value={limit}
                            onChange={(e) => handleLimit(Number(e.target.value))}
                            className="rounded-lg border border-[#eadbcf] bg-white px-4 py-3 outline-none focus:border-[#a87956]"
                        >
                            <option value={10}>10 per page</option>
                            <option value={20}>20 per page</option>
                            <option value={50}>50 per page</option>
                        </select>

                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">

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
                                                className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                    rsvp.attending
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-red-100 text-red-700"
                                                }`}
                                            >
                                                {rsvp.attending
                                                    ? "Attending"
                                                    : "Not attending"}
                                            </span>
                                        </td>

                                        <td className="max-w-xs px-3 py-4 text-[#8b7463]">
                                            {rsvp.message || "—"}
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
                    <div className="mt-5 flex flex-col justify-between gap-4 text-sm text-[#8b7463] sm:flex-row sm:items-center">

                        <p>
                            Showing{" "}
                            {pagination.total === 0
                                ? 0
                                : (pagination.page - 1) * pagination.limit + 1}
                            {" - "}
                            {Math.min(
                                pagination.page * pagination.limit,
                                pagination.total
                            )}
                            {" of "}
                            {pagination.total} responses
                        </p>

                        <p>
                            Page {pagination.page} of {pagination.totalPages}
                        </p>

                    </div>

                    {/* Pagination controls */}
                    {pagination.totalPages > 1 && (
                        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">

                            <button
                                disabled={!pagination.hasPreviousPage || loading}
                                onClick={() => setPage(1)}
                                className="rounded-lg border border-[#eadbcf] px-3 py-2 text-sm text-[#79513a] hover:bg-[#f8eee4] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                First
                            </button>

                            <button
                                disabled={!pagination.hasPreviousPage || loading}
                                onClick={() => setPage(page - 1)}
                                className="rounded-lg border border-[#eadbcf] px-3 py-2 text-sm text-[#79513a] hover:bg-[#f8eee4] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Previous
                            </button>

                            {getPageNumbers().map((pageNumber) => (
                                <button
                                    key={pageNumber}
                                    onClick={() => setPage(pageNumber)}
                                    disabled={loading}
                                    className={`rounded-lg border px-4 py-2 text-sm transition ${
                                        page === pageNumber
                                            ? "border-[#a87956] bg-[#a87956] text-white"
                                            : "border-[#eadbcf] text-[#79513a] hover:bg-[#f8eee4]"
                                    }`}
                                >
                                    {pageNumber}
                                </button>
                            ))}

                            <button
                                disabled={!pagination.hasNextPage || loading}
                                onClick={() => setPage(page + 1)}
                                className="rounded-lg border border-[#eadbcf] px-3 py-2 text-sm text-[#79513a] hover:bg-[#f8eee4] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Next
                            </button>

                            <button
                                disabled={!pagination.hasNextPage || loading}
                                onClick={() => setPage(pagination.totalPages)}
                                className="rounded-lg border border-[#eadbcf] px-3 py-2 text-sm text-[#79513a] hover:bg-[#f8eee4] disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                Last
                            </button>

                        </div>
                    )}

                    {error && (
                        <p className="mt-4 text-sm text-red-600">
                            {error}
                        </p>
                    )}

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
