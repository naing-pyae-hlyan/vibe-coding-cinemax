import Link from "next/link";

import { getAllTitles, getDashboardStats } from "@/lib/content-store";

const formatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium"
});

export default async function AdminDashboardPage() {
  const [stats, titles] = await Promise.all([getDashboardStats(), getAllTitles()]);

  return (
    <div className="grid gap-8">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {[
          { label: "Total Titles", value: stats.total },
          { label: "Movies", value: stats.movies },
          { label: "Series", value: stats.series },
          { label: "Published", value: stats.published },
          { label: "Drafts", value: stats.drafts }
        ].map((stat) => (
          <div key={stat.label} className="surface-card rounded-[1.6rem] p-6">
            <div className="text-sm text-slate-400">{stat.label}</div>
            <div className="headline-font mt-3 text-5xl text-white">{stat.value}</div>
          </div>
        ))}
      </section>

      <section className="surface-card rounded-[2rem] p-6 sm:p-8">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-teal">Library Manager</p>
            <h2 className="headline-font mt-2 text-4xl text-white">All Titles</h2>
          </div>

          <Link
            href="/admin/titles/new"
            className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-ink transition hover:bg-[#ffd39b]"
          >
            Add New Title
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-200">
            <thead className="border-b border-white/10 text-xs uppercase tracking-[0.25em] text-slate-400">
              <tr>
                <th className="pb-4 pr-5">Title</th>
                <th className="pb-4 pr-5">Type</th>
                <th className="pb-4 pr-5">Status</th>
                <th className="pb-4 pr-5">Year</th>
                <th className="pb-4 pr-5">Updated</th>
                <th className="pb-4 pr-5">Actions</th>
              </tr>
            </thead>
            <tbody>
              {titles.map((item) => (
                <tr key={item.id} className="border-b border-white/5">
                  <td className="py-4 pr-5">
                    <div className="font-medium text-white">{item.title}</div>
                    <div className="mt-1 text-xs text-slate-400">{item.slug}</div>
                  </td>
                  <td className="py-4 pr-5 capitalize">{item.kind}</td>
                  <td className="py-4 pr-5">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        item.status === "published"
                          ? "bg-teal/15 text-teal"
                          : "bg-white/10 text-slate-300"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 pr-5">{item.year}</td>
                  <td className="py-4 pr-5 text-slate-400">{formatter.format(new Date(item.updatedAt))}</td>
                  <td className="py-4 pr-5">
                    <div className="flex flex-wrap gap-3">
                      <Link href={`/admin/titles/${item.id}`} className="text-gold">
                        Edit
                      </Link>
                      {item.status === "published" ? (
                        <Link href={`/watch/${item.slug}`} className="text-slate-200">
                          View
                        </Link>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
