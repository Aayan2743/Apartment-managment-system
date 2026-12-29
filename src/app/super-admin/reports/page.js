"use client";

import { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Building2,
  Users,
  Wrench,
  CreditCard,
  Receipt,
  BarChart3,
  Settings,
  LogOut,
  Bell,
  Menu,
  X,
  TrendingUp,
  TrendingDown,
  IndianRupee,
  CalendarDays,
  Download,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  CheckCircle2,
  Clock,
  XCircle,
  Activity,
  PieChart,
  FileText,
  ChevronDown,
} from "lucide-react";

const menuItems = [
  { label: "Overview", href: "/super-admin/dashboard", icon: LayoutDashboard },
  {
    label: "Apartment Registrations",
    href: "/super-admin/apartments",
    icon: Building2,
  },
  { label: "Apartments", href: "/super-admin/communities", icon: Building2 },
  { label: "Residents", href: "/super-admin/residents", icon: Users },
  { label: "Service Providers", href: "/super-admin/providers", icon: Wrench },
  {
    label: "Subscriptions",
    href: "/super-admin/subscriptions",
    icon: CreditCard,
  },
  { label: "Payments", href: "/super-admin/payments", icon: Receipt },
  { label: "Reports", href: "/super-admin/reports", icon: BarChart3 },
  { label: "Settings", href: "/super-admin/settings", icon: Settings },
];

const revenueData = [
  { month: "Jul", apartment: 12000, provider: 2100 },
  { month: "Aug", apartment: 14500, provider: 2700 },
  { month: "Sep", apartment: 16000, provider: 3200 },
  { month: "Oct", apartment: 18500, provider: 3900 },
  { month: "Nov", apartment: 21000, provider: 4300 },
  { month: "Dec", apartment: 24500, provider: 5200 },
];

const residentData = [
  { month: "Jul", owners: 80, tenants: 35 },
  { month: "Aug", owners: 105, tenants: 48 },
  { month: "Sep", owners: 130, tenants: 62 },
  { month: "Oct", owners: 165, tenants: 85 },
  { month: "Nov", owners: 190, tenants: 110 },
  { month: "Dec", owners: 225, tenants: 135 },
];

const registrationData = [
  { month: "Jul", approved: 8, pending: 3 },
  { month: "Aug", approved: 11, pending: 4 },
  { month: "Sep", approved: 13, pending: 5 },
  { month: "Oct", approved: 15, pending: 3 },
  { month: "Nov", approved: 18, pending: 5 },
  { month: "Dec", approved: 21, pending: 6 },
];

const providerCategories = [
  { name: "Plumbing", count: 32, percentage: 80 },
  { name: "Electrical", count: 26, percentage: 65 },
  { name: "Cleaning", count: 22, percentage: 55 },
  { name: "Laundry", count: 18, percentage: 45 },
  { name: "Pest Control", count: 14, percentage: 35 },
  { name: "Painting", count: 10, percentage: 25 },
];

const paymentStats = [
  { label: "Successful", value: 82, count: 412, color: "#245C48" },
  { label: "Pending", value: 12, count: 60, color: "#C5A46D" },
  { label: "Failed", value: 6, count: 30, color: "#B65A45" },
];

const recentReports = [
  {
    id: "RPT-2026-001",
    title: "Apartment Registration Report",
    type: "Registrations",
    date: "29 Dec 2026",
    status: "Completed",
  },
  {
    id: "RPT-2026-002",
    title: "Monthly Revenue Summary",
    type: "Revenue",
    date: "28 Dec 2026",
    status: "Completed",
  },
  {
    id: "RPT-2026-003",
    title: "Resident Growth Report",
    type: "Residents",
    date: "27 Dec 2026",
    status: "Completed",
  },
  {
    id: "RPT-2026-004",
    title: "Provider Performance Report",
    type: "Providers",
    date: "26 Dec 2026",
    status: "Completed",
  },
];

function StatCard({
  title,
  value,
  change,
  subtitle,
  icon: Icon,
  positive = true,
}) {
  return (
    <div className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[#73786F]">{title}</p>
          <h3 className="mt-3 text-2xl font-bold text-[#123D32]">{value}</h3>
          <div className="mt-2 flex items-center gap-1 text-xs">
            <span
              className={`flex items-center gap-1 font-semibold ${positive ? "text-[#245C48]" : "text-[#B65A45]"}`}
            >
              {positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              {change}
            </span>
            <span className="text-[#92958D]">vs previous period</span>
          </div>
          <p className="mt-2 text-xs text-[#92958D]">{subtitle}</p>
        </div>
        <div className="rounded-xl bg-[#E5EEE9] p-3 text-[#245C48]">
          <Icon size={22} />
        </div>
      </div>
    </div>
  );
}

function SectionCard({ title, subtitle, action, children }) {
  return (
    <section className="rounded-2xl border border-[#E9E2D5] bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-[#123D32]">{title}</h3>
          {subtitle && (
            <p className="mt-1 text-xs text-[#73786F]">{subtitle}</p>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function SidebarContent({ onNavigate }) {
  return (
    <>
      <div className="flex h-[115px] items-center gap-3 border-b border-white/10 px-7">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
          <Building2 size={25} />
        </div>
        <div>
          <h2 className="text-xl font-bold tracking-tight text-white">
            ApartmentHub
          </h2>
          <p className="mt-1 text-xs text-[#D5C6A8]">Super Admin Portal</p>
        </div>
      </div>

      <div className="mx-5 my-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C5A46D] font-bold text-[#123D32]">
          SA
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Platform Admin</p>
          <p className="text-xs text-[#B9C9C0]">Administrator</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = item.label === "Reports";
          return (
            <a
              key={item.label}
              href={item.href}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                active
                  ? "bg-[#C5A46D] text-[#123D32]"
                  : "text-[#D4E0D9] hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon size={19} />
              {item.label}
              {active && (
                <span className="ml-auto h-2 w-2 rounded-full bg-[#123D32]" />
              )}
            </a>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-5">
        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-[#D4E0D9] hover:bg-white/10">
          <LogOut size={19} />
          Sign Out
        </button>
      </div>
    </>
  );
}

function BarChart({ data, keys, height = 220, formatter = (value) => value }) {
  const max = Math.max(
    ...data.map((item) => keys.reduce((sum, key) => sum + item[key], 0)),
    1,
  );

  return (
    <div className="w-full">
      <div className="flex h-[220px] items-end justify-between gap-2 border-b border-[#EEE9DF] px-2">
        {data.map((item) => (
          <div
            key={item.month}
            className="flex h-full flex-1 flex-col items-center justify-end gap-2"
          >
            <div className="flex h-[185px] w-full items-end justify-center gap-1">
              {keys.map((key, index) => {
                const colors = ["#245C48", "#C5A46D", "#B9C9C0"];
                const segment = item[key];
                const total = keys.reduce(
                  (sum, current) => sum + item[current],
                  0,
                );
                return (
                  <div
                    key={key}
                    title={`${key}: ${formatter(segment)}`}
                    className="min-w-[7px] max-w-[24px] flex-1 rounded-t-md transition-all"
                    style={{
                      height: `${Math.max((segment / max) * 100, 2)}%`,
                      backgroundColor: colors[index % colors.length],
                      opacity: 0.95,
                    }}
                  />
                );
              })}
            </div>
            <span className="text-xs text-[#92958D]">{item.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LineChart({ data, keys }) {
  const max = Math.max(
    ...data.map((item) => keys.reduce((sum, key) => sum + item[key], 0)),
    1,
  );

  return (
    <div className="space-y-4">
      <div className="grid h-[190px] grid-cols-6 items-end gap-2 border-b border-[#EEE9DF] px-2">
        {data.map((item) => (
          <div
            key={item.month}
            className="flex h-full flex-col items-center justify-end gap-2"
          >
            <div className="flex h-[155px] w-full items-end justify-center gap-1">
              {keys.map((key, index) => (
                <div
                  key={key}
                  className="w-3 rounded-t-full transition-all sm:w-5"
                  title={`${key}: ${item[key]}`}
                  style={{
                    height: `${Math.max((item[key] / max) * 100, 3)}%`,
                    backgroundColor: index === 0 ? "#245C48" : "#C5A46D",
                  }}
                />
              ))}
            </div>
            <span className="text-xs text-[#92958D]">{item.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ReportsPage() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [dateRange, setDateRange] = useState("Last 6 Months");
  const [reportType, setReportType] = useState("All Reports");

  const reportRows = useMemo(() => {
    if (reportType === "All Reports") return recentReports;
    return recentReports.filter((report) => report.type === reportType);
  }, [reportType]);

  const exportCSV = () => {
    const rows = [
      ["Month", "Apartment Revenue", "Provider Revenue", "Total Revenue"],
      ...revenueData.map((item) => [
        item.month,
        item.apartment,
        item.provider,
        item.apartment + item.provider,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "apartmenthub-revenue-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportRegistrations = () => {
    const rows = [
      ["Month", "Approved Apartments", "Pending Apartments"],
      ...registrationData.map((item) => [
        item.month,
        item.approved,
        item.pending,
      ]),
    ];
    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "apartmenthub-registration-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      {mobileMenu && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      <aside className="fixed inset-y-0 left-0 z-50 hidden w-[285px] flex-col bg-[#123D32] lg:flex">
        <SidebarContent />
      </aside>

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[285px] flex-col bg-[#123D32] transition-transform lg:hidden ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={() => setMobileMenu(false)}
          className="absolute right-3 top-3 z-10 rounded-lg p-2 text-white hover:bg-white/10"
        >
          <X size={20} />
        </button>
        <SidebarContent onNavigate={() => setMobileMenu(false)} />
      </aside>

      <main className="min-h-screen lg:ml-[285px]">
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#E9E2D5] bg-white/95 px-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="rounded-lg p-2 text-[#123D32] hover:bg-[#E5EEE9] lg:hidden"
            >
              <Menu size={23} />
            </button>
            <div>
              <h1 className="text-lg font-bold text-[#123D32] md:text-xl">
                Reports & Analytics
              </h1>
              <p className="hidden text-xs text-[#73786F] sm:block">
                Platform performance and business insights
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative rounded-xl border border-[#E9E2D5] p-2.5 text-[#73786F] hover:bg-[#FBF8F1]">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C5A46D]" />
            </button>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E5EEE9] text-sm font-bold text-[#245C48]">
                SA
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold">Super Admin</p>
                <p className="text-xs text-[#73786F]">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1600px] space-y-7 p-4 md:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#73786F]">
                <span>Super Admin</span>
                <span>/</span>
                <span className="font-semibold text-[#245C48]">Reports</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#123D32]">
                Platform Analytics
              </h2>
              <p className="mt-1 text-sm text-[#73786F]">
                Monitor registrations, residents, revenue and provider activity.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-sm font-medium text-[#3D4942] outline-none"
              >
                <option>Last 6 Months</option>
                <option>Last 3 Months</option>
                <option>Last 12 Months</option>
                <option>This Year</option>
              </select>
              <button
                onClick={exportCSV}
                className="flex items-center gap-2 rounded-xl bg-[#123D32] px-4 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
              >
                <Download size={17} /> Export Revenue
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-[#E9E2D5] bg-[#F2EBDD] px-4 py-3 text-xs text-[#75674F]">
            <strong>Demo analytics:</strong> The figures and charts below are
            illustrative sample data. Connect Laravel reporting APIs for live
            platform metrics.
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Revenue"
              value="₹1,26,800"
              change="+18.6%"
              subtitle="Platform revenue"
              icon={IndianRupee}
            />
            <StatCard
              title="Registered Apartments"
              value="86"
              change="+12.4%"
              subtitle="Across all locations"
              icon={Building2}
            />
            <StatCard
              title="Total Residents"
              value="360"
              change="+21.8%"
              subtitle="Owners and tenants"
              icon={Users}
            />
            <StatCard
              title="Active Providers"
              value="112"
              change="+9.2%"
              subtitle="Service professionals"
              icon={Wrench}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <SectionCard
                title="Revenue Overview"
                subtitle="Apartment and service provider subscription revenue"
                action={
                  <button
                    onClick={exportCSV}
                    className="flex items-center gap-1 text-xs font-semibold text-[#245C48]"
                  >
                    <Download size={15} /> CSV
                  </button>
                }
              >
                <div className="mb-5 flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 text-xs text-[#73786F]">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#245C48]" />{" "}
                    Apartments
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#73786F]">
                    <span className="h-2.5 w-2.5 rounded-sm bg-[#C5A46D]" />{" "}
                    Providers
                  </div>
                </div>
                <BarChart
                  data={revenueData}
                  keys={["apartment", "provider"]}
                  formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
                />
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#E5EEE9] p-4">
                    <p className="text-xs text-[#73786F]">Apartment Revenue</p>
                    <p className="mt-1 text-xl font-bold text-[#245C48]">
                      ₹1,06,500
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#F2EBDD] p-4">
                    <p className="text-xs text-[#73786F]">Provider Revenue</p>
                    <p className="mt-1 text-xl font-bold text-[#967344]">
                      ₹21,400
                    </p>
                  </div>
                </div>
              </SectionCard>
            </div>

            <SectionCard
              title="Payment Performance"
              subtitle="Illustrative payment distribution"
            >
              <div className="space-y-5">
                <div
                  className="mx-auto flex h-40 w-40 items-center justify-center rounded-full"
                  style={{
                    background:
                      "conic-gradient(#245C48 0% 82%, #C5A46D 82% 94%, #B65A45 94% 100%)",
                  }}
                >
                  <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white">
                    <span className="text-2xl font-bold text-[#123D32]">
                      502
                    </span>
                    <span className="text-xs text-[#73786F]">Payments</span>
                  </div>
                </div>
                {paymentStats.map((item) => (
                  <div key={item.label}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="flex items-center gap-2 text-[#62685F]">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.label}
                      </span>
                      <strong className="text-[#252C28]">{item.value}%</strong>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#F0ECE4]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${item.value}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                    <p className="mt-1 text-right text-xs text-[#92958D]">
                      {item.count} transactions
                    </p>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <SectionCard
              title="Resident Growth"
              subtitle="Owners and tenants registered by month"
            >
              <div className="mb-4 flex gap-4 text-xs text-[#73786F]">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#245C48]" />{" "}
                  Owners
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#C5A46D]" />{" "}
                  Tenants
                </span>
              </div>
              <LineChart data={residentData} keys={["owners", "tenants"]} />
              <div className="mt-5 flex justify-between rounded-xl bg-[#FBF8F1] p-4">
                <div>
                  <p className="text-xs text-[#73786F]">Owners</p>
                  <p className="mt-1 text-xl font-bold text-[#245C48]">225</p>
                </div>
                <div>
                  <p className="text-xs text-[#73786F]">Tenants</p>
                  <p className="mt-1 text-xl font-bold text-[#967344]">135</p>
                </div>
                <div>
                  <p className="text-xs text-[#73786F]">Total</p>
                  <p className="mt-1 text-xl font-bold text-[#123D32]">360</p>
                </div>
              </div>
            </SectionCard>

            <SectionCard
              title="Apartment Registrations"
              subtitle="Approved and pending apartment registrations"
              action={
                <button
                  onClick={exportRegistrations}
                  className="flex items-center gap-1 text-xs font-semibold text-[#245C48]"
                >
                  <Download size={15} /> CSV
                </button>
              }
            >
              <div className="mb-4 flex gap-4 text-xs text-[#73786F]">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#245C48]" />{" "}
                  Approved
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#C5A46D]" />{" "}
                  Pending
                </span>
              </div>
              <BarChart
                data={registrationData}
                keys={["approved", "pending"]}
              />
              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-[#E5EEE9] p-3">
                  <p className="text-xs text-[#73786F]">Approved</p>
                  <p className="mt-1 text-xl font-bold text-[#245C48]">86</p>
                </div>
                <div className="rounded-xl bg-[#FFF4DD] p-3">
                  <p className="text-xs text-[#73786F]">Pending</p>
                  <p className="mt-1 text-xl font-bold text-[#967344]">26</p>
                </div>
                <div className="rounded-xl bg-[#FBF8F1] p-3">
                  <p className="text-xs text-[#73786F]">Total</p>
                  <p className="mt-1 text-xl font-bold text-[#123D32]">112</p>
                </div>
              </div>
            </SectionCard>
          </div>

          <SectionCard
            title="Service Provider Categories"
            subtitle="Illustrative provider distribution by service type"
          >
            <div className="grid grid-cols-1 gap-x-8 gap-y-5 md:grid-cols-2">
              {providerCategories.map((item) => (
                <div key={item.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-[#3D4942]">
                      {item.name}
                    </span>
                    <span className="text-sm font-bold text-[#123D32]">
                      {item.count} providers
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-[#F0ECE4]">
                    <div
                      className="h-full rounded-full bg-[#245C48]"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard
            title="Generated Reports"
            subtitle="Recent report records"
            action={
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="rounded-lg border border-[#E9E2D5] bg-white px-3 py-2 text-xs outline-none"
              >
                <option>All Reports</option>
                <option>Registrations</option>
                <option>Revenue</option>
                <option>Residents</option>
                <option>Providers</option>
              </select>
            }
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead>
                  <tr className="border-y border-[#EEE9DF] bg-[#FBF8F1] text-xs uppercase tracking-wide text-[#73786F]">
                    <th className="px-4 py-4 font-semibold">Report ID</th>
                    <th className="px-4 py-4 font-semibold">Report Name</th>
                    <th className="px-4 py-4 font-semibold">Type</th>
                    <th className="px-4 py-4 font-semibold">Generated Date</th>
                    <th className="px-4 py-4 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE4]">
                  {reportRows.map((report) => (
                    <tr key={report.id}>
                      <td className="px-4 py-4 text-xs font-semibold text-[#967344]">
                        {report.id}
                      </td>
                      <td className="px-4 py-4 text-sm font-semibold text-[#252C28]">
                        {report.title}
                      </td>
                      <td className="px-4 py-4 text-sm text-[#73786F]">
                        {report.type}
                      </td>
                      <td className="px-4 py-4 text-sm text-[#73786F]">
                        {report.date}
                      </td>
                      <td className="px-4 py-4">
                        <span className="rounded-full bg-[#E5EEE9] px-3 py-1 text-xs font-semibold text-[#245C48]">
                          {report.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {reportRows.length === 0 && (
                <div className="py-8 text-center text-sm text-[#73786F]">
                  No reports found.
                </div>
              )}
            </div>
          </SectionCard>
        </div>
      </main>

      <div className="px-4 pb-6 text-center text-xs text-[#92958D] lg:ml-[285px]">
        ApartmentHub · Reports & Analytics · Frontend Demo
      </div>
    </div>
  );
}
