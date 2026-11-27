export interface HotelTransportOption {
  id: string;
  label: string;
  price: number;
}

export interface HotelItem {
  id: string;
  name: string;
  subName: string;
  location: string;
  state: string;
  rating: number;
  reviewsCount: number;
  guests: number;
  price: number;
  originalPrice: number;
  taxes: number;
  category: string;
  roomTypes?: string[];
  restRoomFeatures?: string[];
  transportOptions?: HotelTransportOption[];
  experience?: string[];
}

export interface HotelFilterCriteria {
  maxPrice: number;
  selectedState: string;
  activeTabCategory: string;
  guestFilter: string;
  searchLocation: string;
  selectedRoomTypes: string[];
  selectedRestRooms: string[];
  requireTransport: boolean;
  selectedExperiences: string[];
  selectedDestinations: string[];
  sortBy: string;
}

export interface OperatorItem {
  sNo: number;
  name: string;
  fleet: string;
  address: string;
  phone: string;
  email: string;
}

export interface BlogItem {
  id: string;
  title: string;
  desc: string;
  category: string;
  date: string;
  image: string;
  readTime?: string;
  author?: string;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = new Date(checkIn).getTime();
  const end = new Date(checkOut).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end)) return 1;
  const diff = Math.round((end - start) / 86400000);
  return Number.isFinite(diff) && diff > 0 ? diff : 1;
}

export function calculateHotelTotal({
  roomPrice,
  nights,
  taxesPerNight,
  transportPrice = 0,
}: {
  roomPrice: number;
  nights: number;
  taxesPerNight: number;
  transportPrice?: number;
}) {
  const safeNights = Math.max(1, Math.floor(nights) || 1);
  const roomSubtotal = roomPrice * safeNights;
  const totalTaxes = taxesPerNight * safeNights;
  const grandTotal = roomSubtotal + totalTaxes + (transportPrice || 0);
  return {
    nights: safeNights,
    roomSubtotal,
    totalTaxes,
    grandTotal,
  };
}

export function filterAndSortHotels<T extends HotelItem>(
  hotels: T[],
  criteria: HotelFilterCriteria
): T[] {
  const {
    maxPrice,
    selectedState,
    activeTabCategory,
    guestFilter,
    searchLocation,
    selectedRoomTypes,
    selectedRestRooms,
    requireTransport,
    selectedExperiences,
    selectedDestinations,
    sortBy,
  } = criteria;

  return hotels
    .filter((hotel) => {
      if (hotel.price > maxPrice) return false;
      if (selectedState !== 'All' && hotel.state !== selectedState) return false;
      if (activeTabCategory !== 'All' && hotel.category !== activeTabCategory) return false;

      if (guestFilter !== 'All') {
        const minGuests = parseInt(guestFilter, 10);
        if (!Number.isNaN(minGuests) && hotel.guests < minGuests) return false;
      }

      if (searchLocation.trim() !== '') {
        const query = searchLocation.toLowerCase();
        const matches =
          hotel.name.toLowerCase().includes(query) ||
          hotel.location.toLowerCase().includes(query) ||
          hotel.subName.toLowerCase().includes(query) ||
          hotel.state.toLowerCase().includes(query);
        if (!matches) return false;
      }

      if (selectedRoomTypes.length > 0) {
        const hasRoomType = hotel.roomTypes?.some((rt) =>
          selectedRoomTypes.some((sel) => rt.toLowerCase().includes(sel.toLowerCase()))
        );
        if (!hasRoomType) return false;
      }

      if (selectedRestRooms.length > 0) {
        const hasRestRoom = selectedRestRooms.every((req) =>
          hotel.restRoomFeatures?.some((rf) => rf.toLowerCase().includes(req.toLowerCase()))
        );
        if (!hasRestRoom) return false;
      }

      if (requireTransport) {
        const hasPaidTransfer = hotel.transportOptions?.some((t) => t.price > 0);
        if (!hasPaidTransfer) return false;
      }

      if (selectedExperiences.length > 0) {
        const hasExp = hotel.experience?.some((exp) => selectedExperiences.includes(exp));
        if (!hasExp) return false;
      }

      if (selectedDestinations.length > 0) {
        const hasDest = selectedDestinations.some(
          (d) =>
            hotel.location.toLowerCase().includes(d.toLowerCase()) ||
            hotel.name.toLowerCase().includes(d.toLowerCase())
        );
        if (!hasDest) return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'low-to-high') return a.price - b.price;
      if (sortBy === 'high-to-low') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });
}

export function getOperatorState(op: Pick<OperatorItem, 'address'>): string {
  if (op.address.includes(', HP')) return 'Himachal Pradesh';
  if (op.address.includes(', UK')) return 'Uttarakhand';
  if (op.address.includes('DELHI') || op.address.includes('Delhi')) return 'Delhi';
  return 'Other';
}

export function filterOperators<T extends OperatorItem>(
  operators: T[],
  search: string,
  state: string
): T[] {
  const q = search.toLowerCase();
  return operators.filter((op) => {
    const matchSearch =
      op.name.toLowerCase().includes(q) ||
      op.fleet.toLowerCase().includes(q) ||
      op.address.toLowerCase().includes(q);
    const matchState = state === 'All' || getOperatorState(op) === state;
    return matchSearch && matchState;
  });
}

export function filterBlogs<T extends BlogItem>(
  blogs: T[],
  search: string,
  category: string
): T[] {
  const q = search.toLowerCase();
  return blogs.filter((b) => {
    const matchesSearch =
      b.title.toLowerCase().includes(q) || b.desc.toLowerCase().includes(q);
    const matchesCat = category === 'All' || b.category === category;
    return matchesSearch && matchesCat;
  });
}
