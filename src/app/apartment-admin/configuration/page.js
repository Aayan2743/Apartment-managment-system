"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Building2,
  Layers3,
  Grid3X3,
  Plus,
  Trash2,
  ChevronDown,
  ChevronUp,
  ArrowLeft,
  Save,
  Settings2,
  Home,
  CheckCircle2,
  Menu,
  X,
  Pencil,
  RotateCcw,
} from "lucide-react";

const floorNames = [
  "Ground Floor",
  "First Floor",
  "Second Floor",
  "Third Floor",
  "Fourth Floor",
  "Fifth Floor",
  "Sixth Floor",
  "Seventh Floor",
  "Eighth Floor",
  "Ninth Floor",
  "Tenth Floor",
];

function createFlat(blockCode, floorIndex, flatIndex) {
  const floorCode = floorIndex === 0 ? "G" : String(floorIndex);

  return {
    id: `${Date.now()}-${Math.random()}`,
    number: `${blockCode}-${floorCode}-${String(flatIndex).padStart(3, "0")}`,
  };
}

function createFloor(blockCode, floorIndex, flatCount = 8) {
  return {
    id: `${Date.now()}-${Math.random()}`,
    name: floorNames[floorIndex] || `Floor ${floorIndex}`,
    flats: Array.from({ length: flatCount }, (_, index) =>
      createFlat(blockCode, floorIndex, index + 1),
    ),
  };
}

function createBlock(blockNumber) {
  const code = String.fromCharCode(64 + blockNumber);

  return {
    id: `${Date.now()}-${Math.random()}`,
    name: `Block ${code}`,
    code,
    floors: [
      createFloor(code, 0, 8),
      createFloor(code, 1, 8),
      createFloor(code, 2, 8),
    ],
  };
}

const initialBlocks = [createBlock(1), createBlock(2)];

export default function ApartmentConfigurationPage() {
  const [blocks, setBlocks] = useState(initialBlocks);
  const [expandedBlocks, setExpandedBlocks] = useState(
    initialBlocks.map((block) => block.id),
  );
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [apartmentName] = useState("Green Valley Residency");

  const totals = useMemo(() => {
    const floors = blocks.reduce(
      (total, block) => total + block.floors.length,
      0,
    );

    const flats = blocks.reduce(
      (total, block) =>
        total +
        block.floors.reduce(
          (floorTotal, floor) => floorTotal + floor.flats.length,
          0,
        ),
      0,
    );

    return {
      blocks: blocks.length,
      floors,
      flats,
    };
  }, [blocks]);

  const toggleBlock = (blockId) => {
    setExpandedBlocks((previous) =>
      previous.includes(blockId)
        ? previous.filter((id) => id !== blockId)
        : [...previous, blockId],
    );
  };

  const updateBlockName = (blockId, name) => {
    setBlocks((previous) =>
      previous.map((block) =>
        block.id === blockId ? { ...block, name } : block,
      ),
    );
  };

  const updateFlatNumber = (blockId, floorId, flatId, number) => {
    setBlocks((previous) =>
      previous.map((block) =>
        block.id === blockId
          ? {
              ...block,
              floors: block.floors.map((floor) =>
                floor.id === floorId
                  ? {
                      ...floor,
                      flats: floor.flats.map((flat) =>
                        flat.id === flatId ? { ...flat, number } : flat,
                      ),
                    }
                  : floor,
              ),
            }
          : block,
      ),
    );
  };

  const updateFloorName = (blockId, floorId, name) => {
    setBlocks((previous) =>
      previous.map((block) =>
        block.id === blockId
          ? {
              ...block,
              floors: block.floors.map((floor) =>
                floor.id === floorId ? { ...floor, name } : floor,
              ),
            }
          : block,
      ),
    );
  };

  const addBlock = () => {
    const nextNumber =
      blocks.reduce((max, block) => {
        const letter = block.code?.charCodeAt(0) || 64;
        return Math.max(max, letter - 64);
      }, 0) + 1;

    const newBlock = createBlock(nextNumber);

    setBlocks((previous) => [...previous, newBlock]);
    setExpandedBlocks((previous) => [...previous, newBlock.id]);
    setMessage("");
  };

  const removeBlock = (blockId) => {
    if (blocks.length === 1) {
      setMessage("At least one block is required.");
      return;
    }

    if (
      !window.confirm(
        "Are you sure you want to remove this block and all its floors and flats?",
      )
    ) {
      return;
    }

    setBlocks((previous) => previous.filter((block) => block.id !== blockId));

    setExpandedBlocks((previous) => previous.filter((id) => id !== blockId));

    setMessage("");
  };

  const addFloor = (blockId) => {
    setBlocks((previous) =>
      previous.map((block) => {
        if (block.id !== blockId) return block;

        const newFloor = createFloor(block.code, block.floors.length, 8);

        return {
          ...block,
          floors: [...block.floors, newFloor],
        };
      }),
    );

    setExpandedBlocks((previous) =>
      previous.includes(blockId) ? previous : [...previous, blockId],
    );

    setMessage("");
  };

  const removeFloor = (blockId, floorId) => {
    const block = blocks.find((item) => item.id === blockId);

    if (!block || block.floors.length === 1) {
      setMessage("Each block must have at least one floor.");
      return;
    }

    if (!window.confirm("Remove this floor and all flats inside it?")) {
      return;
    }

    setBlocks((previous) =>
      previous.map((item) =>
        item.id === blockId
          ? {
              ...item,
              floors: item.floors.filter((floor) => floor.id !== floorId),
            }
          : item,
      ),
    );

    setMessage("");
  };

  const addFlat = (blockId, floorId) => {
    setBlocks((previous) =>
      previous.map((block) => {
        if (block.id !== blockId) return block;

        return {
          ...block,
          floors: block.floors.map((floor) => {
            if (floor.id !== floorId) return floor;

            const nextIndex = floor.flats.length + 1;
            const floorIndex = block.floors.findIndex(
              (item) => item.id === floorId,
            );

            return {
              ...floor,
              flats: [
                ...floor.flats,
                createFlat(block.code, floorIndex, nextIndex),
              ],
            };
          }),
        };
      }),
    );

    setMessage("");
  };

  const removeFlat = (blockId, floorId, flatId) => {
    const block = blocks.find((item) => item.id === blockId);
    const floor = block?.floors.find((item) => item.id === floorId);

    if (!floor || floor.flats.length === 1) {
      setMessage("Each floor must have at least one flat.");
      return;
    }

    setBlocks((previous) =>
      previous.map((item) =>
        item.id === blockId
          ? {
              ...item,
              floors: item.floors.map((currentFloor) =>
                currentFloor.id === floorId
                  ? {
                      ...currentFloor,
                      flats: currentFloor.flats.filter(
                        (flat) => flat.id !== flatId,
                      ),
                    }
                  : currentFloor,
              ),
            }
          : item,
      ),
    );

    setMessage("");
  };

  const updateFlatCount = (blockId, floorId, count) => {
    const safeCount = Math.max(1, Math.min(200, Number(count) || 1));

    setBlocks((previous) =>
      previous.map((block) => {
        if (block.id !== blockId) return block;

        return {
          ...block,
          floors: block.floors.map((floor) => {
            if (floor.id !== floorId) return floor;

            const current = [...floor.flats];

            if (safeCount > current.length) {
              const floorIndex = block.floors.findIndex(
                (item) => item.id === floorId,
              );

              for (let i = current.length; i < safeCount; i++) {
                current.push(createFlat(block.code, floorIndex, i + 1));
              }
            } else {
              current.length = safeCount;
            }

            return { ...floor, flats: current };
          }),
        };
      }),
    );

    setMessage("");
  };

  const saveConfiguration = () => {
    if (!blocks.length) {
      setMessage("Please add at least one block.");
      return;
    }

    const flatNumbers = blocks.flatMap((block) =>
      block.floors.flatMap((floor) =>
        floor.flats.map((flat) => flat.number.trim().toLowerCase()),
      ),
    );

    if (flatNumbers.some((number) => !number)) {
      setMessage("Please enter all flat numbers before saving.");
      return;
    }

    if (new Set(flatNumbers).size !== flatNumbers.length) {
      setMessage("Duplicate flat numbers found. Please use unique numbers.");
      return;
    }

    setSaving(true);
    setMessage("");

    // Demo only: connect this action to your Laravel API later.
    setTimeout(() => {
      setSaving(false);
      setMessage(
        "Demo configuration validated successfully. Connect your Laravel API to permanently save it.",
      );
    }, 700);
  };

  const resetConfiguration = () => {
    if (
      !window.confirm(
        "Reset the entire configuration to the initial demo setup?",
      )
    ) {
      return;
    }

    const freshBlocks = [createBlock(1), createBlock(2)];

    setBlocks(freshBlocks);
    setExpandedBlocks(freshBlocks.map((block) => block.id));
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-[#FBF8F1] text-[#252C28]">
      {mobileSidebar && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileSidebar(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col bg-[#123D32] text-white transition-transform duration-300 ${
          mobileSidebar ? "translate-x-0" : "-translate-x-full"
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

          <button onClick={() => setMobileSidebar(false)} className="lg:hidden">
            <X size={20} />
          </button>
        </div>

        <div className="mx-4 mt-6 rounded-xl bg-white/[0.07] p-4">
          <p className="text-xs text-white/50">CURRENT APARTMENT</p>
          <p className="mt-2 text-sm font-semibold">{apartmentName}</p>
          <div className="mt-3 flex items-center gap-2 text-xs text-[#D8C49B]">
            <CheckCircle2 size={14} />
            Approved Account
          </div>
        </div>

        <nav className="mt-7 flex-1 space-y-2 px-4">
          <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-white/35">
            MAIN MENU
          </p>

          {[
            {
              label: "Dashboard",
              href: "/apartment-admin/dashboard",
              icon: Grid3X3,
            },
            {
              label: "Configuration",
              href: "/apartment-admin/configuration",
              icon: Settings2,
              active: true,
            },
            {
              label: "Blocks",
              href: "/apartment-admin/blocks",
              icon: Building2,
            },
            {
              label: "Floors",
              href: "/apartment-admin/floors",
              icon: Layers3,
            },
            {
              label: "Flats",
              href: "/apartment-admin/flats",
              icon: Home,
            },
            {
              label: "Owners",
              href: "/apartment-admin/owners",
              icon: Building2,
            },
            {
              label: "Tenants",
              href: "/apartment-admin/tenants",
              icon: Grid3X3,
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileSidebar(false)}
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
            className="flex items-center gap-2 text-sm text-white/60 hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="min-h-screen lg:pl-[260px]">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between border-b border-[#E9E2D5] bg-[#FBF8F1]/95 px-4 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebar(true)}
              className="rounded-xl border border-[#E9E2D5] p-2 lg:hidden"
            >
              <Menu size={20} />
            </button>

            <div>
              <h1 className="font-bold sm:text-lg">Apartment Configuration</h1>
              <p className="hidden text-xs text-[#73786F] sm:block">
                Configure blocks, floors and flats.
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 rounded-full bg-[#E5EEE9] px-3 py-2 text-xs font-semibold text-[#245C48] sm:flex">
            <CheckCircle2 size={15} />
            Admin Access
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] space-y-7 p-4 sm:p-7 lg:p-9">
          {/* Heading */}
          <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Link
                href="/apartment-admin/dashboard"
                className="mb-4 inline-flex items-center gap-2 text-xs font-semibold text-[#73786F] hover:text-[#245C48]"
              >
                <ArrowLeft size={15} />
                Back to Dashboard
              </Link>

              <h2 className="text-2xl font-bold sm:text-3xl">
                Configure Your Apartment
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#73786F]">
                Create blocks, define the number of floors in each block, and
                configure individual flats.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={resetConfiguration}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E9E2D5] bg-white px-4 py-3 text-xs font-semibold text-[#73786F] transition hover:bg-[#F5F1E9]"
              >
                <RotateCcw size={16} />
                Reset
              </button>

              <button
                onClick={saveConfiguration}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-[#123D32] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#245C48] disabled:opacity-60"
              >
                <Save size={16} />
                {saving ? "Validating..." : "Save Configuration"}
              </button>
            </div>
          </section>

          {/* Demo notice */}
          <div className="rounded-xl border border-[#E7D9BB] bg-[#F5EFDF] p-4 text-xs leading-6 text-[#78684D]">
            <strong className="text-[#604C2D]">Configuration preview:</strong>{" "}
            You can add, edit and remove blocks, floors and flats here. This is
            currently frontend demo state; changes are not permanently saved.
          </div>

          {/* Message */}
          {message && (
            <div className="rounded-xl border border-[#C5D9CB] bg-[#E5EEE9] px-4 py-3 text-sm text-[#245C48]">
              {message}
            </div>
          )}

          {/* Summary cards */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              {
                label: "Total Blocks",
                value: totals.blocks,
                icon: Building2,
                color: "bg-[#E5EEE9]",
                iconColor: "text-[#245C48]",
              },
              {
                label: "Total Floors",
                value: totals.floors,
                icon: Layers3,
                color: "bg-[#F3EBDD]",
                iconColor: "text-[#A17B3D]",
              },
              {
                label: "Total Flats",
                value: totals.flats,
                icon: Grid3X3,
                color: "bg-[#F2E8DF]",
                iconColor: "text-[#A16D49]",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl border border-[#E9E2D5] bg-white p-5"
                >
                  <div>
                    <p className="text-sm text-[#73786F]">{item.label}</p>
                    <h3 className="mt-2 text-3xl font-bold">{item.value}</h3>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color} ${item.iconColor}`}
                  >
                    <Icon size={23} />
                  </div>
                </div>
              );
            })}
          </section>

          {/* Configuration title */}
          <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold">Block Configuration</h3>
              <p className="mt-1 text-xs text-[#73786F]">
                Manage the structure of your apartment.
              </p>
            </div>

            <button
              onClick={addBlock}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#245C48] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#123D32]"
            >
              <Plus size={18} />
              Add New Block
            </button>
          </section>

          {/* Blocks */}
          <section className="space-y-5">
            {blocks.map((block, blockIndex) => {
              const expanded = expandedBlocks.includes(block.id);

              const flatCount = block.floors.reduce(
                (total, floor) => total + floor.flats.length,
                0,
              );

              return (
                <div
                  key={block.id}
                  className="overflow-hidden rounded-2xl border border-[#E9E2D5] bg-white shadow-sm"
                >
                  {/* Block header */}
                  <div className="flex flex-col justify-between gap-4 bg-[#F7F4EC] p-4 sm:flex-row sm:items-center sm:p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#123D32] text-[#E6D2AA]">
                        <Building2 size={23} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <label className="mb-1 block text-[10px] font-bold tracking-wider text-[#73786F]">
                          BLOCK NAME
                        </label>

                        <input
                          value={block.name}
                          onChange={(e) =>
                            updateBlockName(block.id, e.target.value)
                          }
                          className="w-full max-w-[260px] rounded-lg border border-[#E9E2D5] bg-white px-3 py-2 text-sm font-bold outline-none focus:border-[#245C48]"
                          placeholder="Enter block name"
                        />

                        <p className="mt-1 text-xs text-[#73786F]">
                          Block {blockIndex + 1} · {block.floors.length} floors
                          · {flatCount} flats
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => addFloor(block.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5E1D8] bg-white px-3 py-2.5 text-xs font-semibold text-[#245C48] hover:bg-[#E5EEE9]"
                      >
                        <Plus size={15} />
                        Add Floor
                      </button>

                      <button
                        onClick={() => removeBlock(block.id)}
                        className="rounded-lg border border-[#EBD8D0] bg-white p-2.5 text-[#B16B55] hover:bg-[#FBF0EC]"
                        title="Remove block"
                      >
                        <Trash2 size={16} />
                      </button>

                      <button
                        onClick={() => toggleBlock(block.id)}
                        className="rounded-lg border border-[#E9E2D5] bg-white p-2.5 text-[#526056]"
                      >
                        {expanded ? (
                          <ChevronUp size={18} />
                        ) : (
                          <ChevronDown size={18} />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Floors */}
                  {expanded && (
                    <div className="space-y-5 p-4 sm:p-5">
                      {block.floors.map((floor, floorIndex) => (
                        <div
                          key={floor.id}
                          className="overflow-hidden rounded-xl border border-[#E9E2D5]"
                        >
                          {/* Floor header */}
                          <div className="flex flex-col justify-between gap-3 bg-[#FBF8F1] p-4 sm:flex-row sm:items-center">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E5EEE9] text-[#245C48]">
                                <Layers3 size={19} />
                              </div>

                              <div>
                                <label className="mb-1 block text-[10px] font-bold tracking-wider text-[#73786F]">
                                  FLOOR NAME
                                </label>

                                <input
                                  value={floor.name}
                                  onChange={(e) =>
                                    updateFloorName(
                                      block.id,
                                      floor.id,
                                      e.target.value,
                                    )
                                  }
                                  className="w-full max-w-[220px] rounded-lg border border-[#E9E2D5] bg-white px-3 py-2 text-sm font-semibold outline-none focus:border-[#245C48]"
                                />
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              <div className="flex items-center gap-2 rounded-lg border border-[#E9E2D5] bg-white px-3 py-2">
                                <span className="text-[10px] text-[#73786F]">
                                  Flats
                                </span>

                                <input
                                  type="number"
                                  min="1"
                                  max="200"
                                  value={floor.flats.length}
                                  onChange={(e) =>
                                    updateFlatCount(
                                      block.id,
                                      floor.id,
                                      e.target.value,
                                    )
                                  }
                                  className="w-12 text-center text-sm font-bold outline-none"
                                />
                              </div>

                              <button
                                onClick={() => removeFloor(block.id, floor.id)}
                                className="rounded-lg border border-[#EBD8D0] bg-white p-2.5 text-[#B16B55] hover:bg-[#FBF0EC]"
                                title="Remove floor"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </div>

                          {/* Flats */}
                          <div className="p-4">
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                              <div>
                                <h4 className="text-sm font-bold">
                                  Flat Numbers
                                </h4>
                                <p className="mt-1 text-[11px] text-[#73786F]">
                                  Edit individual flat numbers below.
                                </p>
                              </div>

                              <button
                                onClick={() => addFlat(block.id, floor.id)}
                                className="inline-flex items-center gap-1.5 rounded-lg bg-[#E5EEE9] px-3 py-2 text-xs font-semibold text-[#245C48] hover:bg-[#D8E7DD]"
                              >
                                <Plus size={14} />
                                Add Flat
                              </button>
                            </div>

                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
                              {floor.flats.map((flat, flatIndex) => (
                                <div
                                  key={flat.id}
                                  className="group flex items-center gap-1 rounded-xl border border-[#E9E2D5] bg-white p-2 transition hover:border-[#C5A46D]"
                                >
                                  <div className="min-w-0 flex-1">
                                    <label className="mb-1 block text-[9px] font-semibold text-[#A2A197]">
                                      FLAT {flatIndex + 1}
                                    </label>

                                    <input
                                      value={flat.number}
                                      onChange={(e) =>
                                        updateFlatNumber(
                                          block.id,
                                          floor.id,
                                          flat.id,
                                          e.target.value,
                                        )
                                      }
                                      className="w-full min-w-0 bg-transparent text-xs font-bold text-[#245C48] outline-none"
                                    />
                                  </div>

                                  <button
                                    onClick={() =>
                                      removeFlat(block.id, floor.id, flat.id)
                                    }
                                    className="rounded-md p-1 text-[#B9B7AD] opacity-100 transition hover:bg-[#FBF0EC] hover:text-[#B16B55] sm:opacity-0 sm:group-hover:opacity-100"
                                    title="Remove flat"
                                  >
                                    <X size={14} />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}

                      <button
                        onClick={() => addFloor(block.id)}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#C5A46D] bg-[#FBF8F1] py-3 text-xs font-semibold text-[#8B7045] transition hover:bg-[#F5EFDF]"
                      >
                        <Plus size={16} />
                        Add Another Floor to {block.name}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </section>

          {/* Bottom save */}
          <section className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E9E2D5] bg-white p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <h3 className="font-bold">Ready to save your structure?</h3>
              <p className="mt-1 text-xs text-[#73786F]">
                {totals.blocks} blocks · {totals.floors} floors · {totals.flats}{" "}
                flats
              </p>
            </div>

            <button
              onClick={saveConfiguration}
              disabled={saving}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123D32] px-6 py-3 text-sm font-semibold text-white hover:bg-[#245C48] disabled:opacity-60"
            >
              <Save size={17} />
              {saving ? "Validating..." : "Save Configuration"}
            </button>
          </section>

          <footer className="border-t border-[#E9E2D5] pt-5 text-center text-xs text-[#A2A197]">
            ApartmentHub · Apartment Management Portal
          </footer>
        </main>
      </div>
    </div>
  );
}
