"use client";

import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, SlidersHorizontal } from "lucide-react";
import { useCms, type BookingRecord, type RoomItem } from "@/context/CmsContext";
import { GlassNavbar } from "@/components/GlassNavbar";
import { BookingModal } from "@/components/BookingModal";
import { AdminDashboard } from "@/components/AdminDashboard";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { PageTransition } from "@/components/animations/PageTransition";
import { SPRING } from "@/components/animations/motion-config";
import { RoomsHero } from "@/components/rooms/RoomsHero";
import { RoomSearchBar } from "@/components/rooms/RoomSearchBar";
import { FilterDrawer } from "@/components/rooms/FilterDrawer";
import {
  ActiveFilters,
  buildFilterChips,
} from "@/components/rooms/ActiveFilters";
import { RoomSorting } from "@/components/rooms/RoomSorting";
import { ViewSwitcher } from "@/components/rooms/ViewSwitcher";
import { RoomGrid } from "@/components/rooms/RoomGrid";
import { RoomSkeleton } from "@/components/rooms/RoomSkeleton";
import { RoomEmptyState } from "@/components/rooms/RoomEmptyState";
import { RoomQuickView } from "@/components/rooms/RoomQuickView";
import { RoomLightbox } from "@/components/rooms/RoomLightbox";
import { RoomFAQ } from "@/components/rooms/RoomFAQ";
import {
  calculateNights,
  filterAndSortRooms,
  getNepalTodayStr,
  isRoomBookedForDates,
  type AvailabilityTab,
  type RoomFilterState,
  type SortOption,
  type ViewMode,
} from "@/components/rooms/rooms-utils";

const SAVED_STORAGE_KEY = "abc_saved_room_ids";
const VIEW_STORAGE_KEY = "abc_rooms_view_mode";

function parseCsvInts(val: string | null): number[] {
  if (!val) return [];
  return val
    .split(",")
    .map((n) => parseInt(n, 10))
    .filter((n) => !Number.isNaN(n) && n > 0);
}

function parseCsvStrings(val: string | null): string[] {
  if (!val) return [];
  return val
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function createDefaultFilters(viewMode: ViewMode = "grid"): RoomFilterState {
  return {
    q: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
    minPrice: null,
    maxPrice: null,
    capacities: [],
    roomTypes: [],
    bedTypes: [],
    amenities: [],
    views: [],
    minRating: null,
    availabilityTab: "all",
    onlySaved: false,
    sort: "recommended",
    viewMode,
  };
}

function parseFiltersFromParams(
  params: URLSearchParams,
  fallbackView: ViewMode
): RoomFilterState {
  const minP = params.get("minPrice");
  const maxP = params.get("maxPrice");
  const guestsRaw = params.get("guests");
  const ratingRaw = params.get("rating");
  const tabRaw = params.get("tab") as AvailabilityTab | null;
  const sortRaw = params.get("sort") as SortOption | null;
  const viewRaw = params.get("view") as ViewMode | null;

  const validTabs: AvailabilityTab[] = ["all", "available", "booked"];
  const validSorts: SortOption[] = [
    "recommended",
    "price-asc",
    "price-desc",
    "rating-desc",
    "capacity-desc",
    "size-desc",
    "availability",
  ];

  const today = getNepalTodayStr();
  let checkIn = params.get("checkIn") || "";
  let checkOut = params.get("checkOut") || "";
  if (checkIn && checkIn < today) {
    checkIn = "";
    checkOut = "";
  }
  if (checkIn && checkOut && checkOut <= checkIn) {
    checkOut = "";
  }

  return {
    q: params.get("q") || "",
    checkIn,
    checkOut,
    guests: guestsRaw ? Math.max(1, parseInt(guestsRaw, 10) || 1) : 1,
    minPrice: minP !== null && !Number.isNaN(Number(minP)) ? Number(minP) : null,
    maxPrice: maxP !== null && !Number.isNaN(Number(maxP)) ? Number(maxP) : null,
    capacities: parseCsvInts(params.get("cap")),
    roomTypes: parseCsvStrings(params.get("types")),
    bedTypes: parseCsvStrings(params.get("beds")),
    amenities: parseCsvStrings(params.get("amenities")),
    views: parseCsvStrings(params.get("views")),
    minRating:
      ratingRaw !== null && !Number.isNaN(Number(ratingRaw))
        ? Number(ratingRaw)
        : null,
    availabilityTab:
      tabRaw && validTabs.includes(tabRaw) ? tabRaw : "all",
    onlySaved: params.get("saved") === "1",
    sort:
      sortRaw && validSorts.includes(sortRaw) ? sortRaw : "recommended",
    viewMode:
      viewRaw === "grid" || viewRaw === "list" ? viewRaw : fallbackView,
  };
}

function serializeFiltersToQuery(filters: RoomFilterState): string {
  const params = new URLSearchParams();
  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.checkIn) params.set("checkIn", filters.checkIn);
  if (filters.checkOut) params.set("checkOut", filters.checkOut);
  if (filters.guests > 1) params.set("guests", String(filters.guests));
  if (filters.minPrice !== null) params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice !== null) params.set("maxPrice", String(filters.maxPrice));
  if (filters.capacities.length > 0)
    params.set("cap", filters.capacities.join(","));
  if (filters.roomTypes.length > 0)
    params.set("types", filters.roomTypes.join(","));
  if (filters.bedTypes.length > 0)
    params.set("beds", filters.bedTypes.join(","));
  if (filters.amenities.length > 0)
    params.set("amenities", filters.amenities.join(","));
  if (filters.views.length > 0) params.set("views", filters.views.join(","));
  if (filters.minRating !== null)
    params.set("rating", String(filters.minRating));
  if (filters.availabilityTab !== "all")
    params.set("tab", filters.availabilityTab);
  if (filters.onlySaved) params.set("saved", "1");
  if (filters.sort !== "recommended") params.set("sort", filters.sort);
  if (filters.viewMode !== "grid") params.set("view", filters.viewMode);
  return params.toString();
}

function RoomsExperienceInner() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const {
    rooms: cmsRooms,
    bookings: cmsBookings,
    bookingDraft,
    setBookingDraft,
    setSelectedRoomForBooking,
  } = useCms();

  const [roomsData, setRoomsData] = useState<RoomItem[]>(cmsRooms);
  const [liveBookings, setLiveBookings] =
    useState<BookingRecord[]>(cmsBookings);
  const [isInitialLoading, setIsInitialLoading] = useState(
    cmsRooms.length === 0
  );
  const [apiError, setApiError] = useState<string | null>(null);

  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [urlReady, setUrlReady] = useState(false);
  const [filters, setFilters] = useState<RoomFilterState>(() =>
    createDefaultFilters("grid")
  );
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [checkInSignal, setCheckInSignal] = useState(0);
  const [quickViewRoom, setQuickViewRoom] = useState<RoomItem | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    room: RoomItem;
    index: number;
  } | null>(null);

  const resultsRef = useRef<HTMLElement | null>(null);
  const requestIdRef = useRef(0);
  const hasHydratedDraftRef = useRef(false);

  // Sync CMS rooms into local state whenever context updates
  useEffect(() => {
    if (cmsRooms.length > 0) {
      setRoomsData(cmsRooms);
      setIsInitialLoading(false);
      setApiError(null);
    }
  }, [cmsRooms]);

  useEffect(() => {
    if (cmsBookings.length > 0) {
      setLiveBookings((prev) => (prev.length === 0 ? cmsBookings : prev));
    }
  }, [cmsBookings]);

  // Hydrate URL params, saved room IDs, view preference, and optional bookingDraft after mount
  useEffect(() => {
    const rawParams = new URLSearchParams(searchParams?.toString() || "");
    let fallbackView: ViewMode = "grid";

    try {
      const rawSaved = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (rawSaved) {
        const parsed = JSON.parse(rawSaved);
        if (Array.isArray(parsed)) setSavedIds(parsed.map(String));
      }

      const rawView = window.localStorage.getItem(VIEW_STORAGE_KEY);
      if (rawView === "grid" || rawView === "list") {
        fallbackView = rawView;
      }
    } catch {
      // Ignore storage failures
    }

    const hydrated = parseFiltersFromParams(rawParams, fallbackView);

    if (!hasHydratedDraftRef.current) {
      hasHydratedDraftRef.current = true;
      const urlHasDates =
        Boolean(rawParams.get("checkIn")) || Boolean(rawParams.get("checkOut"));
      const urlHasGuests = Boolean(rawParams.get("guests"));
      const today = getNepalTodayStr();
      if (
        !urlHasDates &&
        bookingDraft &&
        bookingDraft.checkIn &&
        bookingDraft.checkOut &&
        bookingDraft.checkIn >= today &&
        bookingDraft.checkOut > bookingDraft.checkIn
      ) {
        hydrated.checkIn = bookingDraft.checkIn;
        hydrated.checkOut = bookingDraft.checkOut;
        if (!urlHasGuests) {
          hydrated.guests = Math.max(1, bookingDraft.guestsCount || 1);
        }
      } else if (
        !urlHasGuests &&
        bookingDraft &&
        bookingDraft.guestsCount > 1
      ) {
        hydrated.guests = bookingDraft.guestsCount;
      }
    }

    lastSerializedRef.current = serializeFiltersToQuery(hydrated);
    setFilters(hydrated);
    setUrlReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Fetch fresh rooms & bookings with race-condition request guard
  const refreshAvailabilityData = useCallback(async () => {
    const reqId = ++requestIdRef.current;
    try {
      const [bookingsRes, roomsRes] = await Promise.all([
        fetch("/api/bookings", { cache: "no-store" }),
        roomsData.length === 0
          ? fetch("/api/rooms", { cache: "no-store" })
          : Promise.resolve(null),
      ]);

      if (reqId !== requestIdRef.current) return;

      if (bookingsRes.ok) {
        const bJson = await bookingsRes.json();
        if (bJson?.success && Array.isArray(bJson.bookings)) {
          setLiveBookings(bJson.bookings);
        }
      }

      if (roomsRes) {
        if (!roomsRes.ok) {
          throw new Error("Could not load rooms from the server.");
        }
        const rJson = await roomsRes.json();
        if (rJson?.success && Array.isArray(rJson.rooms)) {
          setRoomsData(rJson.rooms);
          setApiError(null);
        }
      }
    } catch (err) {
      if (reqId !== requestIdRef.current) return;
      if (roomsData.length === 0) {
        setApiError(
          err instanceof Error
            ? err.message
            : "Unable to load room availability."
        );
      }
    } finally {
      if (reqId === requestIdRef.current) {
        setIsInitialLoading(false);
      }
    }
  }, [roomsData.length]);

  useEffect(() => {
    refreshAvailabilityData();
  }, [refreshAvailabilityData]);

  // Persist URL search params cleanly without scroll jumps
  const lastSerializedRef = useRef<string>("");
  useEffect(() => {
    if (!urlReady) return;
    const queryStr = serializeFiltersToQuery(filters);
    if (queryStr === lastSerializedRef.current) return;
    lastSerializedRef.current = queryStr;
    const nextUrl = queryStr ? `${pathname}?${queryStr}` : pathname;
    router.replace(nextUrl, { scroll: false });
  }, [filters, pathname, router, urlReady]);

  // Keep CmsContext bookingDraft synced when user picks dates or guests
  useEffect(() => {
    if (filters.checkIn && filters.checkOut) {
      if (
        bookingDraft &&
        bookingDraft.checkIn === filters.checkIn &&
        bookingDraft.checkOut === filters.checkOut &&
        bookingDraft.guestsCount === filters.guests
      ) {
        return;
      }
      setBookingDraft({
        checkIn: filters.checkIn,
        checkOut: filters.checkOut,
        guestsCount: filters.guests,
      });
    }
  }, [filters.checkIn, filters.checkOut, filters.guests, bookingDraft, setBookingDraft]);

  const maxRoomCapacity = useMemo(() => {
    if (roomsData.length === 0) return 6;
    return Math.max(...roomsData.map((r) => r.capacity || 1), 2);
  }, [roomsData]);

  const toggleSavedRoom = useCallback((roomId: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(roomId)
        ? prev.filter((id) => id !== roomId)
        : [...prev, roomId];
      try {
        window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handleViewChange = useCallback((mode: ViewMode) => {
    setFilters((prev) => ({ ...prev, viewMode: mode }));
    try {
      window.localStorage.setItem(VIEW_STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSearchSubmit = useCallback(() => {
    refreshAvailabilityData();
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [refreshAvailabilityData]);

  const handleExploreRooms = useCallback(() => {
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleClearNonDateFilters = useCallback(() => {
    setFilters((prev) => ({
      ...createDefaultFilters(prev.viewMode),
      checkIn: prev.checkIn,
      checkOut: prev.checkOut,
      guests: prev.guests,
      sort: prev.sort,
    }));
  }, []);

  const handleClearAllFilters = useCallback(() => {
    setFilters((prev) => createDefaultFilters(prev.viewMode));
  }, []);

  const handleClearDates = useCallback(() => {
    setFilters((prev) => ({
      ...prev,
      checkIn: "",
      checkOut: "",
      availabilityTab: "all",
    }));
  }, []);

  const handleBookNow = useCallback(
    (room: RoomItem) => {
      if (filters.checkIn && filters.checkOut) {
        setBookingDraft({
          checkIn: filters.checkIn,
          checkOut: filters.checkOut,
          guestsCount: Math.min(filters.guests, room.capacity || filters.guests),
        });
      }
      setSelectedRoomForBooking(room);
    },
    [
      filters.checkIn,
      filters.checkOut,
      filters.guests,
      setBookingDraft,
      setSelectedRoomForBooking,
    ]
  );

  // Filtered rooms ignoring tab so tab counts stay accurate
  const baseMatchedRooms = useMemo(
    () =>
      filterAndSortRooms(roomsData, liveBookings, filters, savedIds, true),
    [roomsData, liveBookings, filters, savedIds]
  );

  const tabCounts = useMemo(() => {
    let available = 0;
    let booked = 0;
    for (const room of baseMatchedRooms) {
      const isBooked = isRoomBookedForDates(
        room,
        liveBookings,
        filters.checkIn,
        filters.checkOut
      );
      if (isBooked) booked++;
      else available++;
    }
    return {
      all: baseMatchedRooms.length,
      available,
      booked,
    };
  }, [baseMatchedRooms, liveBookings, filters.checkIn, filters.checkOut]);

  const filteredRooms = useMemo(
    () =>
      filterAndSortRooms(roomsData, liveBookings, filters, savedIds, false),
    [roomsData, liveBookings, filters, savedIds]
  );

  const hasSelectedDates = Boolean(filters.checkIn && filters.checkOut);
  const nights = hasSelectedDates
    ? calculateNights(filters.checkIn, filters.checkOut)
    : 0;

  const activeChips = useMemo(
    () => buildFilterChips(filters, setFilters),
    [filters]
  );

  const emptyVariant =
    apiError && roomsData.length === 0
      ? "error"
      : hasSelectedDates && tabCounts.available === 0 && roomsData.length > 0
        ? "no-dates-available"
        : "no-results";

  const quickViewBooked = quickViewRoom
    ? isRoomBookedForDates(
        quickViewRoom,
        liveBookings,
        filters.checkIn,
        filters.checkOut
      )
    : false;

  const tabs: { id: AvailabilityTab; label: string; count: number }[] = [
    { id: "all", label: "All Rooms", count: tabCounts.all },
    { id: "available", label: "Available", count: tabCounts.available },
    { id: "booked", label: "Booked", count: tabCounts.booked },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F141C]">
      <GlassNavbar />
      <ScrollProgress />

      <main className="flex-1">
        <PageTransition>
        {/* Asymmetrical Split-Screen Hero + Anchored Reservation Search */}
        <RoomsHero
          rooms={roomsData}
          bookings={liveBookings}
          checkIn={filters.checkIn}
          checkOut={filters.checkOut}
          onExploreRooms={handleExploreRooms}
          onCheckAvailability={() => setCheckInSignal((n) => n + 1)}
          onInspectRoom={(room) => setQuickViewRoom(room)}
          searchBar={
            <RoomSearchBar
              embeddedInHero
              openCheckInSignal={checkInSignal}
              query={filters.q}
              onQueryChange={(q) => setFilters((prev) => ({ ...prev, q }))}
              checkIn={filters.checkIn}
              checkOut={filters.checkOut}
              onDatesChange={(checkIn, checkOut) =>
                setFilters((prev) => ({ ...prev, checkIn, checkOut }))
              }
              guests={filters.guests}
              maxCapacity={maxRoomCapacity}
              onGuestsChange={(guests) =>
                setFilters((prev) => ({ ...prev, guests }))
              }
              onSearchSubmit={handleSearchSubmit}
              onOpenFilters={() => setFiltersOpen(true)}
              activeFilterCount={activeChips.length}
            />
          }
        />

        {/* Results Workspace */}
        <section
          id="rooms-listings"
          ref={resultsRef}
          className="scroll-mt-24 w-full max-w-[1440px] mx-auto px-5 sm:px-6 md:px-10 lg:px-14 xl:px-20 pt-6 sm:pt-8 pb-16 sm:pb-20"
        >
          {/* Compact Results Header & Toolbar */}
          <div className="flex flex-col gap-5 pb-6 border-b border-[#E7E8EB]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Left: Dynamic Result Count + Search Context */}
              <div>
                <h2 className="text-[22px] sm:text-[26px] font-medium tracking-[-0.03em] text-[#0F141C] leading-tight">
                  {filteredRooms.length}{" "}
                  {filteredRooms.length === 1 ? "room found" : "rooms found"}
                </h2>
                <p className="mt-1 text-[14px] text-[#53616B]">
                  {filters.guests}{" "}
                  {filters.guests === 1 ? "guest" : "guests"}
                  {hasSelectedDates
                    ? ` · ${nights} ${nights === 1 ? "night" : "nights"} selected`
                    : " · Select dates to confirm real-time availability"}
                </p>
              </div>

              {/* Right: Sorting, Filters Trigger, Saved Toggle, Grid/List Switcher */}
              <div className="flex flex-wrap items-center gap-2.5">
                {savedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setFilters((prev) => ({
                        ...prev,
                        onlySaved: !prev.onlySaved,
                      }))
                    }
                    aria-pressed={filters.onlySaved}
                    className={`inline-flex items-center gap-2 min-h-[42px] px-4 rounded-full border text-[13.5px] font-medium transition-colors cursor-pointer ${
                      filters.onlySaved
                        ? "border-[#1B2236] bg-[#1B2236] text-white"
                        : "border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[#0F141C]"
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        filters.onlySaved
                          ? "fill-white text-white"
                          : "text-[#B93C3C]"
                      }`}
                    />
                    Saved ({savedIds.length})
                  </button>
                )}

                {roomsData.length > 1 && (
                  <RoomSorting
                    value={filters.sort}
                    onChange={(sort) =>
                      setFilters((prev) => ({ ...prev, sort }))
                    }
                  />
                )}

                <button
                  type="button"
                  onClick={() => setFiltersOpen(true)}
                  className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-full border border-[#E7E8EB] bg-white hover:border-[#0F141C] text-[13.5px] font-medium text-[#0F141C] transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4 text-[#53616B]" />
                  <span>Filters</span>
                  {activeChips.length > 0 && (
                    <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#1B2236] text-white text-[11px] font-semibold">
                      {activeChips.length}
                    </span>
                  )}
                </button>

                {filteredRooms.length > 1 && (
                  <ViewSwitcher
                    value={filters.viewMode}
                    onChange={handleViewChange}
                  />
                )}
              </div>
            </div>

            {/* Availability Tabs with Framer Motion layoutId */}
            {roomsData.length > 1 && (
              <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                <div
                  role="tablist"
                  aria-label="Room availability filter"
                  className="inline-flex items-center p-1 rounded-full bg-[#F7F8FA] border border-[#E7E8EB]"
                >
                  {tabs.map((tab) => {
                    const active = filters.availabilityTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        aria-selected={active}
                        type="button"
                        onClick={() =>
                          setFilters((prev) => ({
                            ...prev,
                            availabilityTab: tab.id,
                          }))
                        }
                        className={`relative px-4 py-2 rounded-full text-[13.5px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? "text-[#0F141C]"
                            : "text-[#53616B] hover:text-[#0F141C]"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="rooms-availability-tab"
                            transition={{ type: "spring", ...SPRING }}
                            className="absolute inset-0 rounded-full bg-white shadow-[0_1px_6px_rgba(15,20,28,0.08)]"
                          />
                        )}
                        <span className="relative z-10 inline-flex items-center gap-1.5">
                          <span>{tab.label}</span>
                          <span
                            className={`text-[12px] tabular-nums ${
                              active ? "text-[#53616B]" : "text-[#8B919B]"
                            }`}
                          >
                            {tab.count}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Active Filter Chips */}
          <ActiveFilters
            filters={filters}
            onUpdate={setFilters}
            onClearNonDateFilters={handleClearNonDateFilters}
          />

          {/* Main Grid / List / Adaptive Featured Showcase / Skeleton / Empty */}
          <div className="mt-7">
            {isInitialLoading ? (
              <RoomSkeleton count={3} view={filters.viewMode} />
            ) : filteredRooms.length === 0 ? (
              <RoomEmptyState
                variant={emptyVariant}
                errorMessage={apiError}
                onClearDates={handleClearDates}
                onResetFilters={handleClearAllFilters}
                onRetry={refreshAvailabilityData}
              />
            ) : (
              <RoomGrid
                rooms={filteredRooms}
                bookings={liveBookings}
                view={filters.viewMode}
                checkIn={filters.checkIn}
                checkOut={filters.checkOut}
                nights={nights}
                savedIds={savedIds}
                onToggleSave={toggleSavedRoom}
                onOpenQuickView={setQuickViewRoom}
                onOpenLightbox={(room, index) =>
                  setLightboxState({ room, index })
                }
                onBookNow={handleBookNow}
              />
            )}
          </div>
        </section>

        {/* Practical Mountain Stay FAQ */}
        <RoomFAQ />
        </PageTransition>
      </main>

      <Footer />

      {/* Sliding Filter Drawer / Mobile Bottom Sheet */}
      <FilterDrawer
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        rooms={roomsData}
        bookings={liveBookings}
        filters={filters}
        savedIds={savedIds}
        onApply={(next) => setFilters(next)}
        onClearAll={handleClearNonDateFilters}
      />

      {/* Interactive Room Quick View Modal */}
      <RoomQuickView
        room={quickViewRoom}
        checkIn={filters.checkIn}
        checkOut={filters.checkOut}
        nights={nights}
        isBookedForSelectedDates={quickViewBooked}
        saved={quickViewRoom ? savedIds.includes(quickViewRoom.id) : false}
        onToggleSave={toggleSavedRoom}
        onOpenLightbox={(room, index) => setLightboxState({ room, index })}
        onBookNow={handleBookNow}
        onClose={() => setQuickViewRoom(null)}
      />

      {/* Fullscreen Image Lightbox */}
      <RoomLightbox
        open={Boolean(lightboxState)}
        images={lightboxState?.room.images || []}
        initialIndex={lightboxState?.index || 0}
        roomName={lightboxState?.room.name || "Room"}
        onClose={() => setLightboxState(null)}
      />

      {/* Preserved Booking & Admin Modals */}
      <BookingModal />
      <AdminDashboard />
    </div>
  );
}

export default function RoomsClient() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white pt-28">
          <div className="max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
            <div className="flex flex-col lg:flex-row gap-10 items-center">
              <div className="w-full lg:w-[42%] space-y-4">
                <div className="h-4 w-44 rounded bg-[#F2F3F5] animate-pulse" />
                <div className="h-16 w-4/5 rounded-xl bg-[#F2F3F5] animate-pulse" />
                <div className="h-14 w-3/4 rounded-xl bg-[#F2F3F5] animate-pulse" />
              </div>
              <div className="w-full lg:w-[58%] aspect-[14/10] rounded-[24px] bg-[#F2F3F5] animate-pulse" />
            </div>
          </div>
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-12">
            <RoomSkeleton count={3} view="grid" />
          </div>
        </div>
      }
    >
      <RoomsExperienceInner />
    </Suspense>
  );
}
