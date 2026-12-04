import MetricCard from "@/components/admin/MetricCard";
import { mockAnalyticsData, mockReviewTrends, mockViolationDistribution } from "@/data/mockAnalytics";
import ReviewTrendChart from "@/components/admin/ReviewTrendChart";
import ViolationChart from "@/components/admin/ViolationChart";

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
            <section className="workspace-panel mt-8 min-w-0 p-4 sm:p-6" aria-labelledby="review-trends">
                <h2 id="review-trends" className="text-base font-semibold">Document Review Trends</h2>
                <p className="mt-1 text-sm text-muted">
                    Track document review volume and compliance violations over time.
                </p>
                <ReviewTrendChart data={mockReviewTrends} />
            </section>
            <section className="workspace-panel mt-8 min-w-0 p-4 sm:p-6" aria-labelledby="violation-distribution">
                <h2 id="violation-distribution" className="text-base font-semibold">Violation Distribution</h2>
                <ViolationChart data={mockViolationDistribution} />
            </section>
        </main>
    );
}
