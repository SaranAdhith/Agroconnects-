// Everything the website says in figures. All prices, rates and lots are samples until the first hub opens.
export const SITE = {
  title: 'Agro Connects',
  // Fill these in when they are confirmed. Empty ones show as "to be announced".
  phone: '', email: '', address: '',
  playStore: '', appStore: '', // paste the store links on release day and the app section turns into download buttons
};
export const RULES = { commission: 0.03, pickup: 0.6, delivery: 1, payDays: 3, disputeDays: 7, duesShare: 0.5, reminders: [7, 15, 30], schemeDays: 90 };
export const CHECKED = '2026-12-27';
export const HUBS = [
  { id: 'pld', name: 'Palladam', lon: 77.29, lat: 10.99, work: 'Vegetables, a solar dryer, a cold room and machines to hire' },
  { id: 'pol', name: 'Pollachi', lon: 77.01, lat: 10.66, work: 'Coconut, coir and machines to hire' },
  { id: 'tpr', name: 'Tiruppur', lon: 77.34, lat: 11.11, work: 'City orders, packing and a cold room' },
  { id: 'cbe', name: 'Coimbatore', lon: 76.96, lat: 11.02, work: 'The market desk for buyers and the export desk' },
  { id: 'erd', name: 'Erode', lon: 77.72, lat: 11.34, work: 'Turmeric, milling and a testing lab' },
];
export const ZONES = {
  kongu: { name: 'Kongu and North West', hubs: 30, grows: 'Coconut, turmeric, poultry, eggs, milk, vegetables, mango' },
  north: { name: 'North', hubs: 22, grows: 'Paddy, groundnut, vegetables, milk, city delivery' },
  delta: { name: 'Delta and Central', hubs: 24, grows: 'Paddy, pulses, banana, sugarcane' },
  south: { name: 'South', hubs: 24, grows: 'Banana, chilli, moringa, palm, spices, flowers' },
};
// District, zone, longitude and latitude of the district headquarters (approximate, for "nearest hub" only).
export const DISTRICTS = [['Ariyalur', 'delta', 79.08, 11.14], ['Chengalpattu', 'north', 79.98, 12.69], ['Chennai', 'north', 80.27, 13.08], ['Coimbatore', 'kongu', 76.96, 11.02], ['Cuddalore', 'delta', 79.77, 11.75], ['Dharmapuri', 'kongu', 78.16, 12.13], ['Dindigul', 'south', 77.98, 10.37], ['Erode', 'kongu', 77.72, 11.34], ['Kallakurichi', 'north', 78.96, 11.74], ['Kancheepuram', 'north', 79.7, 12.83], ['Kanyakumari', 'south', 77.43, 8.18], ['Karur', 'kongu', 78.08, 10.96], ['Krishnagiri', 'kongu', 78.21, 12.52], ['Madurai', 'south', 78.12, 9.93], ['Mayiladuthurai', 'delta', 79.65, 11.1], ['Nagapattinam', 'delta', 79.84, 10.77], ['Namakkal', 'kongu', 78.17, 11.22], ['Nilgiris', 'kongu', 76.7, 11.41], ['Perambalur', 'delta', 78.88, 11.23], ['Pudukkottai', 'delta', 78.82, 10.38], ['Ramanathapuram', 'south', 78.83, 9.37], ['Ranipet', 'north', 79.33, 12.93], ['Salem', 'kongu', 78.15, 11.66], ['Sivaganga', 'south', 78.48, 9.85], ['Tenkasi', 'south', 77.31, 8.96], ['Thanjavur', 'delta', 79.14, 10.79], ['Theni', 'south', 77.48, 10.01], ['Thoothukudi', 'south', 78.13, 8.76], ['Tiruchirappalli', 'delta', 78.7, 10.79], ['Tirunelveli', 'south', 77.7, 8.73], ['Tirupathur', 'north', 78.57, 12.5], ['Tiruppur', 'kongu', 77.34, 11.11], ['Tiruvallur', 'north', 79.91, 13.14], ['Tiruvannamalai', 'north', 79.07, 12.23], ['Tiruvarur', 'delta', 79.64, 10.77], ['Vellore', 'north', 79.13, 12.92], ['Villupuram', 'north', 79.49, 11.94], ['Virudhunagar', 'south', 77.96, 9.58]];
export const PRICES = [
  { k: 'tomato-load', id: 'tomato', name: 'Tomato', hub: 'Palladam', price: 24, was: 22 },
  { k: 'small-onion', id: 'onion', name: 'Small onion', hub: 'Palladam', price: 48, was: 52 },
  { k: 'turmeric', id: 'turmeric', name: 'Turmeric finger', hub: 'Erode', price: 196, was: 194 },
  { k: 'coconut', id: 'coconut', name: 'Coconut', hub: 'Pollachi', price: 26, was: 26, unit: 'each' },
  { k: 'banana', id: 'banana', name: 'Banana', hub: 'Pollachi', price: 32, was: 32 },
  { k: 'moringa', id: 'moringa', name: 'Moringa', hub: 'Palladam', price: 68, was: 60 },
];
export const LOTS = [
  { id: 'PLD-27-0118', k: 'tomato-load', crop: 'Tomato', grade: 'A', qty: 700, price: 24, from: 'Pongalur', hub: 'Palladam', left: 3, days: 4, note: 'Firm, even red' },
  { id: 'PLD-27-0117', k: 'small-onion', crop: 'Small onion', grade: 'A', qty: 400, price: 48, from: 'Sultanpet', hub: 'Palladam', left: 8, days: 12, note: 'Dry skin, sorted' },
  { id: 'POL-27-0093', k: 'coconut', crop: 'Coconut', grade: 'A', qty: 2000, unit: 'nuts', price: 26, from: 'Anaimalai', hub: 'Pollachi', left: 22, days: 25, note: 'Husked, mature' },
  { id: 'ERD-27-0041', k: 'turmeric', crop: 'Turmeric finger', grade: 'A', qty: 1200, price: 196, from: 'Chennimalai', hub: 'Erode', left: 170, days: 180, note: 'Cured and dried' },
  { id: 'PLD-27-0115', k: 'moringa', crop: 'Moringa', grade: 'B', qty: 150, price: 52, from: 'Kangeyam', hub: 'Palladam', left: 1, days: 3, note: 'Mixed lengths' },
  { id: 'POL-27-0090', k: 'banana', crop: 'Banana', grade: 'A', qty: 600, price: 32, from: 'Udumalaipettai', hub: 'Pollachi', left: 3, days: 6, note: 'Half ripe, whole bunches' },
  { id: 'PLD-27-0121', k: 'chilli', crop: 'Green chilli', grade: 'A', qty: 180, price: 44, from: 'Dharapuram', hub: 'Palladam', left: 4, days: 6, note: 'Fresh picked, stalk on' },
  { id: 'TPR-27-0056', k: 'brinjal', crop: 'Brinjal', grade: 'B', qty: 260, price: 21, from: 'Avinashi', hub: 'Tiruppur', left: 2, days: 4, note: 'Mixed sizes' },
  { id: 'TPR-27-0058', k: 'okra', crop: 'Okra', grade: 'A', qty: 220, price: 36, from: 'Uthukuli', hub: 'Tiruppur', left: 2, days: 3, note: 'Tender, under 10 cm' },
];
export const MACHINES = [
  { id: 'tractor', name: 'Tractor with rotavator', rate: 900, deposit: 300, by: 'Operator comes with it', busy: [0, 2, 3] },
  { id: 'tiller', name: 'Power tiller', rate: 450, deposit: 150, by: 'Operator comes with it', busy: [1] },
  { id: 'weeder', name: 'Weeder', rate: 180, deposit: 60, by: 'You operate it, after a short lesson', busy: [3, 4] },
  { id: 'drone', name: 'Drone sprayer', rate: 600, deposit: 200, by: 'Permitted operator only', busy: [1, 2, 4] },
];
export const INPUTS = [
  { id: 'compost', name: 'Enriched compost', size: '40 kg bag', price: 420, tiers: [[1, 420], [50, 385], [100, 360]], asked: 95, check: 'Lab report for nutrients and moisture, with the batch number' },
  { id: 'biochar', name: 'Biochar', size: '25 kg bag', price: 310, tiers: [[1, 310], [50, 290], [100, 275]], asked: 38, check: 'Batch test report. We make no carbon credit promise' },
  { id: 'seed', name: 'Tomato seed', size: '10 g packet', price: 380, tiers: [[1, 380], [50, 360], [100, 345]], asked: 52, check: 'Licensed seller, germination rate and expiry date' },
  { id: 'feed', name: 'Cattle feed', size: '50 kg bag', price: 1450, tiers: [[1, 1450], [50, 1410], [100, 1380]], asked: 61, check: 'Batch number, protein and moisture on the bag' },
];
// Price a kg, share that can be sold, and costs for 1,000 kg. All sample figures.
export const WASTE = [
  { id: 'husk', name: 'Coconut husk', uses: [['Coir and cocopeat', 'Material', 4, 0.9, 1400], ['Boiler fuel', 'Energy', 2.5, 0.95, 1300], ['Mulch and compost', 'Fertiliser', 1.5, 1, 600]] },
  { id: 'stem', name: 'Banana stem', uses: [['Fibre for ropes and bags', 'Material', 3, 0.5, 800], ['Chopped cattle feed', 'Feed', 1.2, 0.9, 500], ['Compost', 'Fertiliser', 0.8, 1, 450]] },
  { id: 'straw', name: 'Paddy straw', uses: [['Dry fodder', 'Feed', 5, 0.9, 1500], ['Mushroom beds', 'Material', 4.5, 0.9, 1500], ['Compost', 'Fertiliser', 1.2, 1, 600]] },
  { id: 'peels', name: 'Peels and rejects', uses: [['Compost', 'Fertiliser', 1.5, 1, 600], ['Biogas', 'Energy', 1, 1, 500], ['Clean peels for feed', 'Feed', 1.1, 0.8, 600]] },
  { id: 'dung', name: 'Cow dung', uses: [['Biogas and slurry', 'Energy', 1.2, 1, 300], ['Worm compost', 'Fertiliser', 2, 0.5, 300], ['Dry fuel', 'Energy', 1, 0.4, 150]] },
  { id: 'litter', name: 'Poultry litter', uses: [['Compost, with test report', 'Fertiliser', 2, 0.8, 700], ['Biogas', 'Energy', 1, 1, 500], ['Biochar, with test report', 'Fertiliser', 1.8, 0.5, 600]] },
];
export const inr = n => (n < 0 ? '−' : '') + '₹' + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: Math.round(Math.abs(n) * 100) % 100 ? 2 : 0, maximumFractionDigits: 2 });
export const n0 = n => n.toLocaleString('en-IN');
