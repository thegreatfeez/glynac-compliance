import MetricCard from "@/components/admin/MetricCard";
import { mockAnalyticsData } from "@/data/mockAnalytics";

export default function AdminPage() {
    return (
        <main className="workspace-page">
            <h1 className="workspace-title">Enterprise Admin Panel</h1>
            <section className="mt-7" aria-labelledby="compliance-overview">
                <h2 id="compliance-overview" className="text-base font-semibold">Compliance Overview</h2>
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {mockAnalyticsData.metrics.map((metric) => (
                        <MetricCard key={metric.label} metric={metric} />
                    ))}
                </div>
            </section>
        </main>
    );
}
