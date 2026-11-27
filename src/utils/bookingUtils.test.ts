import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateNights,
  calculateHotelTotal,
  filterAndSortHotels,
  getOperatorState,
  filterOperators,
  filterBlogs,
} from './bookingUtils';
import { DETAILED_HOTELS, OPERATORS_TABLE_DATA } from '../data/detailedData';

test('calculateNights returns positive day difference or defaults to 1', () => {
  assert.equal(calculateNights('2026-12-27', '2026-12-30'), 3);
  assert.equal(calculateNights('2026-12-27', '2026-12-27'), 1);
  assert.equal(calculateNights('2026-12-30', '2026-12-27'), 1);
  assert.equal(calculateNights('invalid', '2026-12-30'), 1);
});

test('calculateHotelTotal computes room subtotal, taxes, and transport add-on', () => {
  const res = calculateHotelTotal({
    roomPrice: 3500,
    nights: 2,
    taxesPerNight: 175,
    transportPrice: 1800,
  });
  assert.equal(res.nights, 2);
  assert.equal(res.roomSubtotal, 7000);
  assert.equal(res.totalTaxes, 350);
  assert.equal(res.grandTotal, 9150);
});

test('filterAndSortHotels filters by state, price, and sorts low-to-high', () => {
  const results = filterAndSortHotels(DETAILED_HOTELS, {
    maxPrice: 3500,
    selectedState: 'Himachal Pradesh',
    activeTabCategory: 'All',
    guestFilter: 'All',
    searchLocation: '',
    selectedRoomTypes: [],
    selectedRestRooms: [],
    requireTransport: false,
    selectedExperiences: [],
    selectedDestinations: [],
    sortBy: 'low-to-high',
  });

  assert.ok(results.length >= 2);
  assert.ok(results.every((h) => h.state === 'Himachal Pradesh' && h.price <= 3500));
  for (let i = 1; i < results.length; i++) {
    assert.ok(results[i].price >= results[i - 1].price);
  }
});

test('getOperatorState and filterOperators match state and fleet query', () => {
  assert.equal(getOperatorState({ address: 'THE MALL ROAD, MANALI, HP 175131' }), 'Himachal Pradesh');
  assert.equal(getOperatorState({ address: 'TAPOVAN, RISHIKESH, UK 249192' }), 'Uttarakhand');
  assert.equal(getOperatorState({ address: 'ISBT KASHMERE GATE, DELHI 110054' }), 'Delhi');

  const spitiOps = filterOperators(OPERATORS_TABLE_DATA, 'Spiti', 'Himachal Pradesh');
  assert.ok(spitiOps.length >= 1);
  assert.ok(spitiOps.every((op) => getOperatorState(op) === 'Himachal Pradesh'));
});

test('filterBlogs filters by search query and category', () => {
  const sample = [
    { id: '1', title: 'Spiti 4x4 Road Guide', desc: 'Atal Tunnel', category: 'Road Trips', date: '2026', image: '' },
    { id: '2', title: 'Auli Ski Slope', desc: 'Snow skiing', category: 'Winter Travel', date: '2026', image: '' },
  ];
  assert.equal(filterBlogs(sample, 'spiti', 'All').length, 1);
  assert.equal(filterBlogs(sample, '', 'Winter Travel').length, 1);
  assert.equal(filterBlogs(sample, 'spiti', 'Winter Travel').length, 0);
});
