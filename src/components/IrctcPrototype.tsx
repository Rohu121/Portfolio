import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  BedDouble,
  Bot,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Globe,
  Home,
  MoreHorizontal,
  Route,
  SlidersHorizontal,
  TrainFront,
  User,
  Utensils,
  Wifi,
} from 'lucide-react';
import type { IrctcScreen } from '../data/projects';

interface IrctcPrototypeProps {
  initialScreen?: IrctcScreen;
}

interface TrainClassOption {
  code: 'SL' | '3A' | '2A' | '1A';
  status: 'Waiting List' | 'Available';
  available: boolean;
  seatsText: string;
  price: number;
}

const TRAIN_CLASSES: TrainClassOption[] = [
  { code: 'SL', status: 'Waiting List', available: false, seatsText: '34 Seats in WL', price: 580 },
  { code: '3A', status: 'Available', available: true, seatsText: '09 Seats', price: 1450.5 },
  { code: '2A', status: 'Available', available: true, seatsText: '21 Seats', price: 2080 },
  { code: '1A', status: 'Available', available: true, seatsText: '09 Seats', price: 3490 },
];

const CLASS_FILTERS = ['All classes', 'AC 3 Tier (3A)', 'AC 2 Tier (2A)', 'Sleeper (SL)'];
const QUOTA_OPTIONS = ['General', 'Tatkal', 'Ladies', 'Senior Citizen'];
const DATE_OPTIONS = ['Sun, 04 Feb', 'Mon, 05 Feb', 'Tue, 06 Feb', 'Wed, 07 Feb'];
const SEARCH_FILTERS = ['Flexible with date', 'Disability concession', 'Connecting journey'];

type SeatCell =
  | { type: 'aisle'; key: string }
  | { type: 'seat'; num: string; base: 'available' | 'booked' | 'reserved' };

const SEAT_LAYOUT: SeatCell[] = [
  { type: 'seat', num: '01', base: 'available' },
  { type: 'seat', num: '02', base: 'available' },
  { type: 'aisle', key: 'a1' },
  { type: 'seat', num: '07', base: 'reserved' },
  { type: 'seat', num: '03', base: 'available' },
  { type: 'seat', num: '04', base: 'available' },
  { type: 'aisle', key: 'a2' },
  { type: 'seat', num: '08', base: 'available' },
  { type: 'seat', num: '05', base: 'booked' },
  { type: 'seat', num: '06', base: 'available' },
  { type: 'aisle', key: 'a3' },
  { type: 'seat', num: '09', base: 'booked' },
];

const SCREEN_TABS: { id: IrctcScreen; label: string }[] = [
  { id: 'home', label: '1. Train services' },
  { id: 'search', label: '2. Search train' },
  { id: 'trains', label: '3. Select train' },
  { id: 'seats', label: '4. Select seat' },
];

function StatusBar({ onBar = false }: { onBar?: boolean }) {
  return (
    <div
      className={`h-8 px-5 pt-1.5 shrink-0 flex items-center justify-between text-[11px] font-semibold text-white ${
        onBar ? 'bg-[#171c26]' : ''
      }`}
    >
      <span className="font-mono-num">9:41</span>
      <div className="flex items-center gap-1.5 text-white/90">
        <span className="text-[10px]">5G</span>
        <Wifi className="w-3 h-3" strokeWidth={2.2} />
        <span className="font-mono-num text-[10px]">100%</span>
      </div>
    </div>
  );
}

export function IrctcPrototype({ initialScreen = 'home' }: IrctcPrototypeProps) {
  const [screen, setScreen] = useState<IrctcScreen>(initialScreen);
  const [swapped, setSwapped] = useState(false);
  const [classIdx, setClassIdx] = useState(0);
  const [quotaIdx, setQuotaIdx] = useState(0);
  const [roundTrip, setRoundTrip] = useState(true);
  const [activeFilters, setActiveFilters] = useState<string[]>(['Disability concession']);
  const [dateIdx, setDateIdx] = useState(1);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [activeCard, setActiveCard] = useState(1);
  const [activeClass, setActiveClass] = useState<TrainClassOption>(TRAIN_CLASSES[1]);
  const [compartment, setCompartment] = useState<'07' | '08' | '09'>('07');
  const [selectedSeats, setSelectedSeats] = useState<string[]>(['01', '02', '03']);
  const [showFareBreakup, setShowFareBreakup] = useState(false);
  const [confirmedMsg, setConfirmedMsg] = useState<string | null>(null);

  const fromStation = swapped
    ? { code: 'SUR', name: 'Solapur Jn' }
    : { code: 'YPR', name: 'Yeshwantpur Jn' };
  const toStation = swapped
    ? { code: 'YPR', name: 'Yeshwantpur Jn' }
    : { code: 'SUR', name: 'Solapur Jn' };

  const seatTotal = useMemo(
    () => selectedSeats.length * activeClass.price,
    [selectedSeats.length, activeClass.price]
  );

  const toggleFilter = (label: string) => {
    setActiveFilters((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const toggleSeat = (num: string) => {
    setConfirmedMsg(null);
    setSelectedSeats((prev) =>
      prev.includes(num) ? prev.filter((s) => s !== num) : [...prev, num].sort()
    );
  };

  const formattedPrice = (val: number) =>
    Number.isInteger(val) ? `₹${val}` : `₹${val.toFixed(1)}`;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-2.5 px-2.5 py-3 bg-[radial-gradient(circle_at_top,#151c2e,#07090d_68%)]">
      {/* Screen switcher toolbar */}
      <div
        className="flex flex-wrap items-center justify-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/10 shrink-0"
        role="tablist"
        aria-label="IRCTC prototype screens"
      >
        {SCREEN_TABS.map((tab) => {
          const isActive = screen === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setScreen(tab.id);
                setShowFareBreakup(false);
                setConfirmedMsg(null);
              }}
              className={`px-2.5 py-1.5 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#2674ff] text-white'
                  : 'text-[#9aa3b5] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Interactive Phone Frame */}
      <div className="irctc-grid-bg w-full max-w-[356px] flex-1 min-h-0 max-h-[560px] rounded-[34px] border-[6px] border-[#161a24] shadow-[0_24px_55px_rgba(0,0,0,0.72),0_0_0_1px_rgba(255,255,255,0.08)] flex flex-col overflow-hidden text-[#f3f5f9]">
        {/* SCREEN 1: TRAIN SERVICES */}
        {screen === 'home' && (
          <div className="flex flex-col flex-1 min-h-0">
            <StatusBar />
            <div className="flex-1 overflow-y-auto no-scrollbar px-3.5 pt-2 pb-3 flex flex-col gap-2.5">
              <div className="text-[12.5px] font-medium text-[#8d96a8]">Train services</div>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setScreen('search')}
                  className="bg-[#2674ff] rounded-2xl p-3 min-h-[108px] flex flex-col justify-between text-left transition-transform hover:scale-[1.015] cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-white/18 grid place-items-center text-white">
                    <TrainFront className="w-[18px] h-[18px]" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-white">Train</div>
                    <div className="text-[10px] text-white/85 leading-tight">
                      Book your next train
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setScreen('search')}
                  className="bg-[#181d27] border border-white/[0.05] hover:border-white/15 rounded-2xl p-3 min-h-[108px] flex flex-col justify-between text-left transition-colors cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#232936] grid place-items-center text-[#d6dce8]">
                    <Utensils className="w-[18px] h-[18px]" strokeWidth={1.7} />
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-white">Food</div>
                    <div className="text-[10px] text-[#8d96a8] leading-tight">
                      Food delivery at your seat
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setScreen('search')}
                  className="bg-[#181d27] border border-white/[0.05] hover:border-white/15 rounded-2xl p-3 min-h-[108px] flex flex-col justify-between text-left transition-colors cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#232936] grid place-items-center text-[#d6dce8]">
                    <Bot className="w-[18px] h-[18px]" strokeWidth={1.7} />
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-white">Ask Disha</div>
                    <div className="text-[10px] text-[#8d96a8] leading-tight">
                      Virtual assistant
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setScreen('search')}
                  className="bg-[#181d27] border border-white/[0.05] hover:border-white/15 rounded-2xl p-3 min-h-[108px] flex flex-col justify-between text-left transition-colors cursor-pointer"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#232936] grid place-items-center text-[#d6dce8]">
                    <BedDouble className="w-[18px] h-[18px]" strokeWidth={1.7} />
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold text-white">Rooms</div>
                    <div className="text-[10px] text-[#8d96a8] leading-tight">
                      Book rooms at stations
                    </div>
                  </div>
                </button>
              </div>

              <div className="text-[12.5px] font-medium text-[#8d96a8] mt-1">Other services</div>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  ['Flight', 'Book your next flight'],
                  ['Hotel', 'Book your next stay'],
                  ['Bus', 'Book your next bus'],
                  ['Tourism', 'Explore tour options'],
                ].map(([title, sub]) => (
                  <button
                    key={title}
                    type="button"
                    onClick={() => setScreen('search')}
                    className="bg-[#181d27] border border-white/[0.05] hover:border-white/15 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer"
                  >
                    <div className="text-[13px] font-semibold text-white">{title}</div>
                    <div className="text-[10px] text-[#8d96a8]">{sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#171c26] px-4 py-2 flex items-center justify-between shrink-0 border-t border-white/[0.05]">
              <button
                type="button"
                onClick={() => setScreen('home')}
                className="inline-flex items-center gap-1.5 bg-[#2674ff] text-white text-[11.5px] font-semibold px-3.5 py-1.5 rounded-full cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" strokeWidth={2} />
                Home
              </button>
              <button
                type="button"
                onClick={() => setScreen('search')}
                aria-label="Search trains"
                className="p-1.5 text-[#8d96a8] hover:text-white cursor-pointer"
              >
                <Globe className="w-[18px] h-[18px]" strokeWidth={1.7} />
              </button>
              <button
                type="button"
                onClick={() => setScreen('trains')}
                aria-label="Select train"
                className="p-1.5 text-[#8d96a8] hover:text-white cursor-pointer"
              >
                <User className="w-[18px] h-[18px]" strokeWidth={1.7} />
              </button>
              <button
                type="button"
                onClick={() => setScreen('seats')}
                aria-label="Select seats"
                className="p-1.5 text-[#8d96a8] hover:text-white cursor-pointer"
              >
                <MoreHorizontal className="w-[18px] h-[18px]" strokeWidth={1.7} />
              </button>
            </div>
            <div className="h-3.5 bg-[#171c26] grid place-items-center shrink-0">
              <div className="w-24 h-1 rounded-full bg-white/80" />
            </div>
          </div>
        )}

        {/* SCREEN 2: SEARCH TRAIN */}
        {screen === 'search' && (
          <div className="flex flex-col flex-1 min-h-0">
            <div className="bg-[#171c26] shrink-0">
              <StatusBar onBar />
              <div className="relative px-4 pt-1 pb-2.5 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setScreen('home')}
                  aria-label="Back to Train services"
                  className="absolute left-3 p-1 text-white/90 hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h4 className="text-[14.5px] font-semibold text-white">Search train</h4>
              </div>
            </div>

            <div className="bg-[#df9555] text-[#1f1204] text-[10px] font-medium px-3 py-1.5 whitespace-nowrap overflow-hidden text-ellipsis shrink-0">
              Important notice banner adapts to priority level (yellow, orange, or red)
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-3.5 flex flex-col gap-2.5">
              <div className="bg-[#181d27] rounded-[18px] p-3.5 border border-white/[0.05] flex flex-col gap-2.5 relative">
                <div>
                  <span className="text-[10px] text-[#8d96a8] block mb-1">From</span>
                  <div className="bg-[#232936] rounded-[10px] px-3 py-2 flex items-baseline gap-2">
                    <strong className="text-[15.5px] font-semibold text-white">
                      {fromStation.code}
                    </strong>
                    <span className="text-[11px] text-[#8d96a8]">{fromStation.name}</span>
                  </div>
                </div>

                {/* Perforated ticket divider */}
                <div className="relative h-6 -mx-3.5 flex items-center justify-center">
                  <div className="absolute left-3.5 right-3.5 top-1/2 border-t border-dashed border-[#363e52]" />
                  <span className="absolute -left-2 w-4 h-4 rounded-full bg-[#090c12]" aria-hidden="true" />
                  <span className="absolute -right-2 w-4 h-4 rounded-full bg-[#090c12]" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => setSwapped((prev) => !prev)}
                    aria-label="Swap departure and arrival stations"
                    className="relative z-10 w-7 h-7 rounded-full bg-[#2674ff] text-white grid place-items-center hover:brightness-110 transition cursor-pointer"
                  >
                    <ArrowUpDown className="w-3.5 h-3.5" strokeWidth={2.2} />
                  </button>
                </div>

                <div>
                  <span className="text-[10px] text-[#8d96a8] block mb-1">To</span>
                  <div className="bg-[#232936] rounded-[10px] px-3 py-2 flex items-baseline gap-2">
                    <strong className="text-[15.5px] font-semibold text-white">
                      {toStation.code}
                    </strong>
                    <span className="text-[11px] text-[#8d96a8]">{toStation.name}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setClassIdx((i) => (i + 1) % CLASS_FILTERS.length)}
                    className="text-left cursor-pointer"
                  >
                    <span className="text-[10px] text-[#8d96a8] block mb-1">Classes</span>
                    <div className="bg-[#232936] hover:bg-[#2a3142] rounded-[10px] px-2.5 py-2 flex items-center justify-between text-[11px] text-[#e5e8f0]">
                      <span className="truncate">{CLASS_FILTERS[classIdx]}</span>
                      <ChevronDown className="w-3 h-3 shrink-0 text-[#8d96a8]" />
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuotaIdx((i) => (i + 1) % QUOTA_OPTIONS.length)}
                    className="text-left cursor-pointer"
                  >
                    <span className="text-[10px] text-[#8d96a8] block mb-1">Quota</span>
                    <div className="bg-[#232936] hover:bg-[#2a3142] rounded-[10px] px-2.5 py-2 flex items-center justify-between text-[11px] text-[#e5e8f0]">
                      <span className="truncate">{QUOTA_OPTIONS[quotaIdx]}</span>
                      <ChevronDown className="w-3 h-3 shrink-0 text-[#8d96a8]" />
                    </div>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setRoundTrip((prev) => !prev)}
                  className="inline-flex items-center gap-2 text-[11.5px] text-[#a5aebf] self-start cursor-pointer"
                >
                  <span
                    className={`w-4 h-4 rounded-[4px] grid place-items-center transition-colors ${
                      roundTrip ? 'bg-[#2674ff] text-white' : 'bg-[#2c3344] text-transparent'
                    }`}
                  >
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                  Round trip
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] text-[#8d96a8] block mb-1">Departure date</span>
                    <div className="bg-[#232936] rounded-[10px] px-2.5 py-2 text-[11px] text-[#e5e8f0] font-mono-num">
                      Sun, 27 Nov
                    </div>
                  </div>
                  <div className={roundTrip ? 'opacity-100' : 'opacity-40'}>
                    <span className="text-[10px] text-[#8d96a8] block mb-1">Return date</span>
                    <div className="bg-[#232936] rounded-[10px] px-2.5 py-2 text-[11px] text-[#e5e8f0] font-mono-num">
                      {roundTrip ? 'Tue, 29 Nov' : 'One-way'}
                    </div>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] text-[#8d96a8] block mb-1.5">Filters</span>
                  <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                    {SEARCH_FILTERS.map((label) => {
                      const active = activeFilters.includes(label);
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => toggleFilter(label)}
                          className={`px-2.5 py-1.5 rounded-full text-[10.5px] whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#2674ff] bg-[#2674ff]/15 text-white font-medium'
                              : 'border-[#353c4d] text-[#c7cdd9] hover:border-[#4b556d]'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setScreen('trains')}
                  className="w-full mt-1 bg-[#2674ff] hover:brightness-110 text-white rounded-[11px] py-2.5 text-[13px] font-semibold transition cursor-pointer"
                >
                  Search trains
                </button>
              </div>
            </div>

            <div className="h-3.5 grid place-items-center shrink-0">
              <div className="w-24 h-1 rounded-full bg-white/75" />
            </div>
          </div>
        )}

        {/* SCREEN 3: SELECT TRAIN */}
        {screen === 'trains' && (
          <div className="flex flex-col flex-1 min-h-0">
            <div className="bg-[#171c26] shrink-0">
              <StatusBar onBar />
              <div className="relative px-4 pt-1 pb-2 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setScreen('search')}
                  aria-label="Back to Search train"
                  className="absolute left-3 p-1 text-white/90 hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h4 className="text-[14.5px] font-semibold text-white">Select train</h4>
              </div>
              <div className="px-4 pb-3 flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[14.5px] font-semibold text-white leading-tight">
                      {fromStation.code}
                    </div>
                    <div className="text-[10px] text-[#8d96a8]">{fromStation.name}</div>
                  </div>
                  <div className="flex-1 border-t border-dashed border-[#3b4459] mx-2" />
                  <div className="text-right">
                    <div className="text-[14.5px] font-semibold text-white leading-tight">
                      {toStation.code}
                    </div>
                    <div className="text-[10px] text-[#8d96a8]">{toStation.name}</div>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-3 text-[11.5px] font-medium">
                  <button
                    type="button"
                    aria-label="Previous day"
                    onClick={() => setDateIdx((i) => (i - 1 + DATE_OPTIONS.length) % DATE_OPTIONS.length)}
                    className="w-6 h-6 rounded-md bg-[#232936] grid place-items-center text-[#b0b8c9] hover:text-white cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-mono-num min-w-[84px] text-center">
                    {DATE_OPTIONS[dateIdx]}
                  </span>
                  <button
                    type="button"
                    aria-label="Next day"
                    onClick={() => setDateIdx((i) => (i + 1) % DATE_OPTIONS.length)}
                    className="w-6 h-6 rounded-md bg-[#232936] grid place-items-center text-[#b0b8c9] hover:text-white cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 px-3 pt-2.5 pb-1 shrink-0">
              <button
                type="button"
                onClick={() => setOnlyAvailable((v) => !v)}
                className={`px-2.5 py-1 rounded-full text-[10.5px] border transition-colors cursor-pointer whitespace-nowrap ${
                  onlyAvailable
                    ? 'border-[#23a55a] bg-[#23a55a]/15 text-[#7ef0aa]'
                    : 'border-[#2a3142] bg-[#181d27] text-[#d6dce8]'
                }`}
              >
                Available
              </button>
              <button
                type="button"
                onClick={() => setQuotaIdx((i) => (i + 1) % QUOTA_OPTIONS.length)}
                className="px-2.5 py-1 rounded-full text-[10.5px] border border-[#2a3142] bg-[#181d27] text-[#d6dce8] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                {QUOTA_OPTIONS[quotaIdx]}
                <ChevronDown className="w-2.5 h-2.5 text-[#8d96a8]" />
              </button>
              <button
                type="button"
                aria-label="Filter options"
                onClick={() => setScreen('search')}
                className="ml-auto w-6 h-6 rounded-full border border-[#2a3142] bg-[#181d27] grid place-items-center text-[#d6dce8] cursor-pointer"
              >
                <SlidersHorizontal className="w-3 h-3" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar px-3 py-2 flex flex-col gap-2.5">
              {[0, 1, 2].map((cardIdx) => {
                const visibleClasses = onlyAvailable
                  ? TRAIN_CLASSES.filter((c) => c.available)
                  : TRAIN_CLASSES;
                return (
                  <div
                    key={cardIdx}
                    className="bg-[#181d27] border border-white/[0.05] rounded-[14px] p-3 flex flex-col gap-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-[13px] font-semibold text-white">
                        SUR Express (134556)
                      </strong>
                      <span className="inline-flex items-center gap-1 text-[9.5px] text-[#cfd6e4] bg-[#232936] px-2 py-1 rounded-md whitespace-nowrap">
                        <Route className="w-2.5 h-2.5" />
                        View Route
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="text-[12.5px] font-semibold text-white font-mono-num">
                          19:20
                        </div>
                        <div className="text-[9.5px] text-[#8d96a8]">{fromStation.name}</div>
                        <div className="text-[9.5px] text-[#8d96a8]">Tue, 04 Feb</div>
                      </div>
                      <div className="flex-1 text-center px-1">
                        <div className="border-t border-dashed border-[#3b4459] mb-1" />
                        <span className="text-[9.5px] text-[#8d96a8]">10 hr 38 min</span>
                      </div>
                      <div className="text-right">
                        <div className="text-[12.5px] font-semibold text-white font-mono-num">
                          05:52
                        </div>
                        <div className="text-[9.5px] text-[#8d96a8]">{toStation.name}</div>
                        <div className="text-[9.5px] text-[#8d96a8]">Tue, 05 Feb</div>
                      </div>
                    </div>

                    <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                      {visibleClasses.map((cls) => {
                        const isSelected = activeCard === cardIdx && activeClass.code === cls.code;
                        return (
                          <button
                            key={cls.code}
                            type="button"
                            onClick={() => {
                              setActiveCard(cardIdx);
                              setActiveClass(cls);
                            }}
                            className={`min-w-[82px] shrink-0 rounded-[9px] p-2 text-left border-[1.5px] transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-[#2674ff] bg-[#2674ff]/12'
                                : 'border-transparent bg-[#232936] hover:border-white/15'
                            }`}
                          >
                            <div className="flex items-center gap-1 mb-1">
                              <strong className="text-[11px] font-semibold text-white">
                                {cls.code}
                              </strong>
                              <span
                                className={`text-[8px] font-semibold px-1 py-0.5 rounded-[4px] text-white ${
                                  cls.available ? 'bg-[#23a55a]' : 'bg-[#dc383b]'
                                }`}
                              >
                                {cls.available ? 'Available' : 'WL'}
                              </span>
                            </div>
                            <div className="text-[9.5px] text-[#c7cfdd] whitespace-nowrap">
                              {cls.seatsText}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="relative bg-[#171c26] px-3.5 pt-2.5 pb-1 border-t border-white/[0.06] shrink-0">
              {showFareBreakup && (
                <div className="mb-2 rounded-lg bg-[#232936] border border-white/10 p-2.5 text-[10.5px] text-[#d6dce8] flex flex-col gap-1">
                  <div className="flex justify-between">
                    <span>Base fare ({activeClass.code})</span>
                    <span className="font-mono-num">{formattedPrice(activeClass.price - 45)}</span>
                  </div>
                  <div className="flex justify-between text-[#8d96a8]">
                    <span>Reservation & GST</span>
                    <span className="font-mono-num">₹45</span>
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[9.5px] text-[#8d96a8]">
                    SUR Express (134556), {activeClass.code}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <strong className="text-[17px] font-bold text-white font-mono-num">
                      {formattedPrice(activeClass.price)}
                    </strong>
                    <button
                      type="button"
                      onClick={() => setShowFareBreakup((v) => !v)}
                      className="text-[10.5px] text-[#4c8eff] font-medium hover:underline cursor-pointer"
                    >
                      Fare breakup
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowFareBreakup(false);
                    setScreen('seats');
                  }}
                  className="bg-[#2674ff] hover:brightness-110 text-white text-[12px] font-semibold px-3.5 py-2.5 rounded-[10px] whitespace-nowrap cursor-pointer"
                >
                  Proceed to book
                </button>
              </div>
            </div>
            <div className="h-3.5 bg-[#171c26] grid place-items-center shrink-0">
              <div className="w-24 h-1 rounded-full bg-white/80" />
            </div>
          </div>
        )}

        {/* SCREEN 4: SELECT SEAT */}
        {screen === 'seats' && (
          <div className="flex flex-col flex-1 min-h-0">
            <div className="bg-[#171c26] shrink-0">
              <StatusBar onBar />
              <div className="relative px-4 pt-1 pb-2.5 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setScreen('trains')}
                  aria-label="Back to Select train"
                  className="absolute left-3 p-1 text-white/90 hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h4 className="text-[14.5px] font-semibold text-white">Select seat</h4>
              </div>
            </div>

            <div className="bg-[#df9555] text-[#1f1204] text-[10px] font-medium px-3 py-1.5 leading-snug shrink-0">
              Top seats or an entire compartment can be reserved for Tatkal.
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-3.5 flex flex-col gap-3">
              <div className="flex items-center justify-between text-[10px] text-[#9ea7b8]">
                <span className="inline-flex items-center gap-1.5">
                  <i className="w-2.5 h-2.5 rounded-[3px] bg-[#2e3545] inline-block" />
                  Booked
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <i className="w-2.5 h-2.5 rounded-[3px] bg-[#23a55a] inline-block" />
                  Available
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <i className="w-2.5 h-2.5 rounded-[3px] bg-[#a78bfa] inline-block" />
                  Reserved
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <i className="w-2.5 h-2.5 rounded-[3px] bg-[#2674ff] inline-block" />
                  Selected
                </span>
              </div>

              <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                {(['07', '08', '09'] as const).map((comp) => (
                  <button
                    key={comp}
                    type="button"
                    onClick={() => {
                      setCompartment(comp);
                      setConfirmedMsg(null);
                    }}
                    className={`px-3 py-1.5 rounded-[9px] text-[11px] font-semibold border whitespace-nowrap transition-colors cursor-pointer ${
                      compartment === comp
                        ? 'bg-[#2674ff] border-[#2674ff] text-white'
                        : 'bg-[#181d27] border-[#2a3142] text-[#cfd6e4] hover:border-white/20'
                    }`}
                  >
                    Compartment {comp}
                  </button>
                ))}
              </div>

              <div className="bg-[#181d27] border border-white/[0.05] rounded-2xl p-3.5 grid grid-cols-[1fr_1fr_20px_1fr] gap-2.5 items-center">
                {SEAT_LAYOUT.map((cell) => {
                  if (cell.type === 'aisle') {
                    return (
                      <div
                        key={cell.key}
                        className="h-full border-l border-dashed border-[#2f3749] mx-auto"
                        aria-hidden="true"
                      />
                    );
                  }
                  const isLocked = cell.base === 'booked' || cell.base === 'reserved';
                  const isSelected = !isLocked && selectedSeats.includes(cell.num);

                  let seatStyle =
                    'bg-[#23a55a]/12 border-[#23a55a]/55 text-[#66e59c] hover:bg-[#23a55a]/22 cursor-pointer';
                  if (isSelected) {
                    seatStyle = 'bg-[#2674ff] border-[#2674ff] text-white cursor-pointer';
                  } else if (cell.base === 'booked') {
                    seatStyle = 'bg-[#232834] border-[#2e3545] text-[#5e687d] cursor-not-allowed';
                  } else if (cell.base === 'reserved') {
                    seatStyle = 'bg-[#8b5cf6]/14 border-[#8b5cf6]/55 text-[#c4b5fd] cursor-not-allowed';
                  }

                  return (
                    <button
                      key={cell.num}
                      type="button"
                      disabled={isLocked}
                      aria-pressed={isSelected}
                      aria-label={`Seat ${cell.num}, ${
                        isLocked ? cell.base : isSelected ? 'selected' : 'available'
                      }`}
                      onClick={() => toggleSeat(cell.num)}
                      className={`h-11 rounded-[10px] border-[1.5px] text-[12px] font-semibold font-mono-num grid place-items-center transition-colors ${seatStyle}`}
                    >
                      {cell.num}
                    </button>
                  );
                })}
              </div>

              {confirmedMsg && (
                <div className="rounded-xl bg-[#23a55a]/15 border border-[#23a55a]/45 px-3 py-2 text-[11px] text-[#8ef2b7]">
                  {confirmedMsg}
                </div>
              )}
            </div>

            <div className="bg-[#171c26] px-3.5 pt-2.5 pb-1 border-t border-white/[0.06] shrink-0">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[9.5px] text-[#8d96a8] font-mono-num">
                    C {compartment} · {selectedSeats.length ? selectedSeats.join(', ') : 'None'}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <strong className="text-[17px] font-bold text-white font-mono-num">
                      {formattedPrice(seatTotal)}
                    </strong>
                    <span className="text-[10.5px] text-[#8d96a8]">
                      {selectedSeats.length} {selectedSeats.length === 1 ? 'seat' : 'seats'}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={selectedSeats.length === 0}
                  onClick={() =>
                    setConfirmedMsg(
                      `Ready for passenger details: Compartment ${compartment}, seats ${selectedSeats.join(', ')} (${formattedPrice(seatTotal)}).`
                    )
                  }
                  className="bg-[#2674ff] disabled:opacity-45 disabled:cursor-not-allowed hover:brightness-110 text-white text-[12px] font-semibold px-3.5 py-2.5 rounded-[10px] whitespace-nowrap cursor-pointer"
                >
                  Enter details
                </button>
              </div>
            </div>
            <div className="h-3.5 bg-[#171c26] grid place-items-center shrink-0">
              <div className="w-24 h-1 rounded-full bg-white/80" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
