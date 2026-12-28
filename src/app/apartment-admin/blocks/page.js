"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Building2,
  LayoutDashboard,
  Settings,
  Layers3,
  Grid3X3,
  Users,
  UserRound,
  Wallet,
  Bell,
  Menu,
  X,
  Plus,
  Search,
  Pencil,
  Trash2,
  ChevronRight,
  MapPin,
  MoreVertical,
  CheckCircle2,
  ArrowUpRight,
  Filter,
  Home,
  Eye,
} from "lucide-react";

const initialBlocks = [
  {
    id: 1,
    name: "Block A",
    code: "A",
    floors: 5,
    flats: 40,
    occupied: 34,
    vacant: 6,
    status: "Active",
    createdAt: "12 Dec 2026",
  },
  {
    id: 2,
    name: "Block B",
    code: "B",
    floors: 4,
    flats: 32,
    occupied: 28,
    vacant: 4,
    status: "Active",
    createdAt: "14 Dec 2026",
  },
  {
    id: 3,
    name: "Block C",
    code: "C",
    floors: 6,
    flats: 48,
    occupied: 41,
    vacant: 7,
    status: "Active",
    createdAt: "15 Dec 2026",
  },
  {
    id: 4,
    name: "Block D",
    code: "D",
    floors: 3,
    flats: 24,
    occupied: 18,
    vacant: 6,
    status: "Active",
    createdAt: "18 Dec 2026",
  },
];

const navigation = [
  {
    label: "Dashboard",
    href: "/apartment-admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Configuration",
    href: "/apartment-admin/configuration",
    icon: Settings,
  },
  {
    label: "Blocks",
    href: "/apartment-admin/blocks",
    icon: Building2,
    active: true,
  },
  {
    label: "Floors",
    href: "/apartment-admin/floors",
    icon: Layers3,
  },
  {
    label: "Flats",
    href: "/apartment-admin/flats",
    icon: Grid3X3,
  },
  {
    label: "Owners",
    href: "/apartment-admin/owners",
    icon: Users,
  },
  {
    label: "Tenants",
    href: "/apartment-admin/tenants",
    icon: UserRound,
  },
  {
    label: "Maintenance",
    href: "/apartment-admin/maintenance",
    icon: Wallet,
  },
  {
    label: "Notices",
    href: "/apartment-admin/notices",
    icon: Bell,
  },
];

export default function BlocksPage() {
  const [blocks, setBlocks] = useState(initialBlocks);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBlock, setEditingBlock] = useState(null);
  const [blockName, setBlockName] = useState("");
  const [blockCode, setBlockCode] = useState("");
  const [message, setMessage] = useState("");
  const [menuId, setMenuId] = useState(null);

  const filteredBlocks = useMemo(() => {
    return blocks.filter((block) =>
      `${block.name} ${block.code}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  }, [blocks, search]);

  const totals = useMemo(() => {
    return {
      blocks: blocks.length,
      floors: blocks.reduce((sum, block) => sum + block.floors, 0),
      flats: blocks.reduce((sum, block) => sum + block.flats, 0),
      occupied: blocks.reduce((sum, block) => sum + block.occupied, 0),
    };
  }, [blocks]);

  const openAddModal = () => {
    setEditingBlock(null);
    setBlockName("");
    setBlockCode("");
    setMessage("");
    setModalOpen(true);
  };

  const openEditModal = (block) => {
    setEditingBlock(block);
    setBlockName(block.name);
    setBlockCode(block.code);
    setMessage("");
    setModalOpen(true);
    setMenuId(null);
  };

  const saveBlock = (e) => {
    e.preventDefault();

    const name = blockName.trim();
    const code = blockCode.trim().toUpperCase();

    if (!name || !code) {
      setMessage("Please enter both block name and block code.");
      return;
    }

    const duplicate = blocks.some(
      (block) =>
        block.code.toLowerCase() === code.toLowerCase() &&
        block.id !== editingBlock?.id,
    );

    if (duplicate) {
      setMessage("This block code already exists.");
      return;
    }

    if (editingBlock) {
      setBlocks((previous) =>
        previous.map((block) =>
          block.id === editingBlock.id ? { ...block, name, code } : block,
        ),
      );
    } else {
      const newBlock = {
        id: Date.now(),
        name,
        code,
        floors: 0,
        flats: 0,
        occupied: 0,
        vacant: 0,
        status: "Active",
        createdAt: new Date().toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      };

      setBlocks((previous) => [...previous, newBlock]);
    }

    setModalOpen(false);
    setMessage("");
  };

  const deleteBlock = (id) => {
    const block = blocks.find((item) => item.id === id);

    if (!block) return;

    if (
      !window.confirm(
        `Delete ${block.name}? This demo action removes it from this page only.`,
      )
    ) {
      return;
    }

    setBlocks((previous) => previous.filter((item) => item.id !== id));

    setMenuId(null);
  };

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-[#123D32] text-white transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-[78px] items-center justify-between border-b border-white/10 px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5A46D] text-[#123D32]">
              <Building2 size={22} />
            </div>
            <div>
              <p className="font-bold">ApartmentHub</p>
              <p className="text-[10px] tracking-[1.5px] text-white/50">
                ADMIN PORTAL
              </p>
            </div>
          </Link>

          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X size={20} />
          </button>
        </div>

        <div className="mx-4 mt-6 rounded-xl bg-white/[0.07] p-4">
          <p className="text-xs text-white/50">CURRENT APARTMENT</p>
          <p className="mt-2 text-sm font-semibold">Green Valley Residency</p>
          <div className="mt-3 flex items-center gap-2 text-xs text-[#D8C49B]">
            <CheckCircle2 size={14} />
            Approved Account
          </div>
        </div>

        <nav className="mt-7 flex-1 space-y-1 overflow-y-auto px-4 pb-5">
          <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-white/35">
            MAIN MENU
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                  item.active
                    ? "bg-[#C5A46D] font-semibold text-[#123D32]"
                    : "text-white/65 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-5">
          <Link
            href="/apartment-admin/dashboard"
            className="text-sm text-white/60 hover:text-white"
          >
            ← Back to Dashboard
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="min-h-screen lg:pl-[260px]">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between border-b border-[#E9E2D5] bg-[#FBF8F1]/95 px-4 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#E9E2D5] p-2 lg:hidden"
            >
              <Menu size={20} />
            </button>

            <div>
              <h1 className="font-bold sm:text-lg">Blocks Management</h1>
              <p className="hidden text-xs text-[#73786F] sm:block">
                Manage all apartment blocks.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="relative rounded-xl border border-[#E9E2D5] bg-white p-2.5">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#C5A46D]" />
            </button>

            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#245C48] text-xs font-bold text-white">
                GA
              </div>
              <div>
                <p className="text-xs font-semibold">Apartment Admin</p>
                <p className="text-[10px] text-[#73786F]">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] space-y-7 p-4 sm:p-7 lg:p-9">
          {/* Heading */}
          <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#A17B3D]">
                Apartment Management
              </p>

              <h2 className="text-2xl font-bold sm:text-3xl">
                Blocks Management
              </h2>

              <p className="mt-2 text-sm text-[#73786F]">
                Create and manage the blocks in your apartment.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href="/apartment-admin/configuration"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-xs font-semibold hover:bg-[#F5F1E9]"
              >
                <Settings size={16} />
                Configuration
              </Link>

              <button
                onClick={openAddModal}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-xs font-semibold text-white hover:bg-[#245C48]"
              >
                <Plus size={17} />
                Add New Block
              </button>
            </div>
          </section>

          {/* Demo notice */}
          <div className="rounded-xl border border-[#E7D9BB] bg-[#F5EFDF] p-4 text-xs leading-6 text-[#78684D]">
            <strong className="text-[#604C2D]">Demo data:</strong> Block records
            on this page are sample records. They are not yet synchronized with
            the Configuration page or a Laravel database.
          </div>

          {/* Stats */}
          <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            {[
              {
                label: "Total Blocks",
                value: totals.blocks,
                icon: Building2,
                bg: "bg-[#E5EEE9]",
                color: "text-[#245C48]",
              },
              {
                label: "Total Floors",
                value: totals.floors,
                icon: Layers3,
                bg: "bg-[#F3EBDD]",
                color: "text-[#A17B3D]",
              },
              {
                label: "Total Flats",
                value: totals.flats,
                icon: Grid3X3,
                bg: "bg-[#F2E8DF]",
                color: "text-[#A16D49]",
              },
              {
                label: "Occupied Flats",
                value: totals.occupied,
                icon: Home,
                bg: "bg-[#EAECE5]",
                color: "text-[#526B4D]",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#E9E2D5] bg-white p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#73786F]">{item.label}</p>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
                    >
                      <Icon size={20} />
                    </div>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold">{item.value}</h3>
                </div>
              );
            })}
          </section>

          {/* Block list */}
          <section className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E9E2D5] p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-bold">All Apartment Blocks</h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  {filteredBlocks.length} blocks found
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A2A197]"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search blocks..."
                    className="w-full rounded-xl border border-[#E9E2D5] bg-[#FBF8F1] py-2.5 pl-10 pr-4 text-xs outline-none focus:border-[#245C48] sm:w-[230px]"
                  />
                </div>
              </div>
            </div>

            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-[#F7F4EC]">
                  <tr className="text-[10px] uppercase tracking-wider text-[#73786F]">
                    <th className="px-6 py-4 font-bold">Block Details</th>
                    <th className="px-5 py-4 font-bold">Floors</th>
                    <th className="px-5 py-4 font-bold">Total Flats</th>
                    <th className="px-5 py-4 font-bold">Occupied</th>
                    <th className="px-5 py-4 font-bold">Vacant</th>
                    <th className="px-5 py-4 font-bold">Status</th>
                    <th className="px-5 py-4 text-right font-bold">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0EDE5]">
                  {filteredBlocks.map((block) => (
                    <tr
                      key={block.id}
                      className="transition hover:bg-[#FBF8F1]"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                            <Building2 size={19} />
                          </div>
                          <div>
                            <p className="text-sm font-bold">{block.name}</p>
                            <p className="mt-1 text-[10px] text-[#A2A197]">
                              Code: {block.code}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold">
                        {block.floors}
                      </td>

                      <td className="px-5 py-4 text-sm font-semibold">
                        {block.flats}
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-sm font-semibold text-[#245C48]">
                          {block.occupied}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-sm font-semibold text-[#A17B3D]">
                          {block.vacant}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5EEE9] px-2.5 py-1.5 text-[10px] font-semibold text-[#245C48]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#245C48]" />
                          {block.status}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={() => openEditModal(block)}
                            className="rounded-lg p-2 text-[#73786F] hover:bg-[#E5EEE9] hover:text-[#245C48]"
                            title="Edit block"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            onClick={() => deleteBlock(block.id)}
                            className="rounded-lg p-2 text-[#A16D49] hover:bg-[#F2E8DF]"
                            title="Delete block"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="space-y-3 p-4 md:hidden">
              {filteredBlocks.map((block) => (
                <div
                  key={block.id}
                  className="rounded-xl border border-[#E9E2D5] p-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5EEE9] text-[#245C48]">
                        <Building2 size={20} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold">{block.name}</h4>
                        <p className="text-[10px] text-[#73786F]">
                          Code: {block.code}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full bg-[#E5EEE9] px-2.5 py-1 text-[10px] font-semibold text-[#245C48]">
                      {block.status}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {[
                      ["Floors", block.floors],
                      ["Total Flats", block.flats],
                      ["Occupied", block.occupied],
                      ["Vacant", block.vacant],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-lg bg-[#FBF8F1] p-3">
                        <p className="text-[10px] text-[#73786F]">{label}</p>
                        <p className="mt-1 text-sm font-bold">{value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex gap-2 border-t border-[#F0EDE5] pt-3">
                    <button
                      onClick={() => openEditModal(block)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#E5EEE9] py-2.5 text-xs font-semibold text-[#245C48]"
                    >
                      <Pencil size={14} />
                      Edit
                    </button>

                    <button
                      onClick={() => deleteBlock(block.id)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#F2E8DF] py-2.5 text-xs font-semibold text-[#A16D49]"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredBlocks.length === 0 && (
              <div className="px-5 py-16 text-center">
                <Building2 size={35} className="mx-auto text-[#B9B7AD]" />
                <h3 className="mt-3 font-semibold">No blocks found</h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Try another search or create a new block.
                </p>
              </div>
            )}
          </section>

          {/* Footer */}
          <footer className="border-t border-[#E9E2D5] pt-5 text-center text-xs text-[#A2A197]">
            © 2026 ApartmentHub. All rights reserved.
          </footer>
        </main>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/45 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">
                  {editingBlock ? "Edit Block" : "Add New Block"}
                </h3>
                <p className="mt-1 text-xs text-[#73786F]">
                  Enter the block information below.
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-[#73786F] hover:bg-[#F5F1E9]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveBlock} className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Block Name
                </label>
                <input
                  value={blockName}
                  onChange={(e) => setBlockName(e.target.value)}
                  placeholder="Example: Block A"
                  className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm outline-none focus:border-[#245C48]"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold">
                  Block Code
                </label>
                <input
                  value={blockCode}
                  onChange={(e) => setBlockCode(e.target.value)}
                  placeholder="Example: A"
                  maxLength={10}
                  className="w-full rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm uppercase outline-none focus:border-[#245C48]"
                />
              </div>

              {message && (
                <p className="rounded-lg bg-[#F2E8DF] p-3 text-xs text-[#A16D49]">
                  {message}
                </p>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 rounded-xl border border-[#E9E2D5] px-4 py-3 text-sm font-semibold"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-[#123D32] px-4 py-3 text-sm font-semibold text-white hover:bg-[#245C48]"
                >
                  {editingBlock ? "Update Block" : "Create Block"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
