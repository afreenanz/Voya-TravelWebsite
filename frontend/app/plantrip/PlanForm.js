// Generated from frontend/app/plantrip/PlanForm.jsx by scripts/build_frontend.mjs (Babel 7.29.0). Do not edit.
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// plantrip/PlanForm.jsx
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect;
var DESTINATIONS_LIST = [
// ── Top picks ──────────────────────────────────────────────
{
  name: 'Thailand',
  flag: '🇹🇭',
  hint: 'Bangkok · Beaches · Temples'
}, {
  name: 'Bali',
  flag: '🇮🇩',
  hint: 'Temples · Rice Fields · Surf'
}, {
  name: 'Japan',
  flag: '🇯🇵',
  hint: 'Tokyo · Kyoto · Cherry Blossoms'
}, {
  name: 'Dubai',
  flag: '🇦🇪',
  hint: 'Skyline · Desert · Luxury'
}, {
  name: 'Goa',
  flag: '🇮🇳',
  hint: 'Beaches · Nightlife · Portuguese'
}, {
  name: 'Maldives',
  flag: '🇲🇻',
  hint: 'Overwater Villas · Coral Reefs'
}, {
  name: 'Vietnam',
  flag: '🇻🇳',
  hint: 'Hoi An · Ha Long Bay · Pho'
}, {
  name: 'Switzerland',
  flag: '🇨🇭',
  hint: 'Alps · Lakes · Trains'
}, {
  name: 'Paris',
  flag: '🇫🇷',
  hint: 'Eiffel Tower · Art · Cuisine'
}, {
  name: 'New York',
  flag: '🇺🇸',
  hint: 'Manhattan · Central Park · Jazz'
},
// ── Asia ───────────────────────────────────────────────────
{
  name: 'Singapore',
  flag: '🇸🇬',
  hint: 'Gardens · Food · Marina Bay'
}, {
  name: 'Malaysia',
  flag: '🇲🇾',
  hint: 'KL · Penang · Borneo'
}, {
  name: 'Philippines',
  flag: '🇵🇭',
  hint: 'Palawan · Cebu · Islands'
}, {
  name: 'Sri Lanka',
  flag: '🇱🇰',
  hint: 'Temples · Tea · Wildlife'
}, {
  name: 'Nepal',
  flag: '🇳🇵',
  hint: 'Everest · Kathmandu · Trekking'
}, {
  name: 'Bhutan',
  flag: '🇧🇹',
  hint: 'Monasteries · Mountains · Happiness'
}, {
  name: 'Cambodia',
  flag: '🇰🇭',
  hint: 'Angkor Wat · Phnom Penh'
}, {
  name: 'Laos',
  flag: '🇱🇦',
  hint: 'Luang Prabang · Waterfalls'
}, {
  name: 'Myanmar',
  flag: '🇲🇲',
  hint: 'Bagan · Inle Lake · Pagodas'
}, {
  name: 'China',
  flag: '🇨🇳',
  hint: 'Great Wall · Shanghai · Beijing'
}, {
  name: 'South Korea',
  flag: '🇰🇷',
  hint: 'Seoul · K-Culture · Temples'
}, {
  name: 'Taiwan',
  flag: '🇹🇼',
  hint: 'Taipei · Night Markets · Mountains'
}, {
  name: 'Hong Kong',
  flag: '🇭🇰',
  hint: 'Skyline · Dim Sum · Shopping'
}, {
  name: 'Mongolia',
  flag: '🇲🇳',
  hint: 'Gobi Desert · Nomads · Steppes'
}, {
  name: 'Uzbekistan',
  flag: '🇺🇿',
  hint: 'Samarkand · Silk Road · Mosques'
}, {
  name: 'Kazakhstan',
  flag: '🇰🇿',
  hint: 'Almaty · Steppe · Adventure'
}, {
  name: 'Georgia',
  flag: '🇬🇪',
  hint: 'Tbilisi · Caucasus · Wine'
}, {
  name: 'Armenia',
  flag: '🇦🇲',
  hint: 'Yerevan · Monasteries · History'
}, {
  name: 'Turkey',
  flag: '🇹🇷',
  hint: 'Istanbul · Cappadocia · Beaches'
}, {
  name: 'Jordan',
  flag: '🇯🇴',
  hint: 'Petra · Wadi Rum · Dead Sea'
}, {
  name: 'Oman',
  flag: '🇴🇲',
  hint: 'Muscat · Wadis · Desert'
}, {
  name: 'Qatar',
  flag: '🇶🇦',
  hint: 'Doha · Souq Waqif · Desert'
}, {
  name: 'Saudi Arabia',
  flag: '🇸🇦',
  hint: 'Riyadh · AlUla · Red Sea'
}, {
  name: 'Israel',
  flag: '🇮🇱',
  hint: 'Jerusalem · Tel Aviv · Dead Sea'
},
// ── Europe ─────────────────────────────────────────────────
{
  name: 'Italy',
  flag: '🇮🇹',
  hint: 'Rome · Venice · Florence'
}, {
  name: 'Spain',
  flag: '🇪🇸',
  hint: 'Barcelona · Madrid · Seville'
}, {
  name: 'Greece',
  flag: '🇬🇷',
  hint: 'Santorini · Athens · Islands'
}, {
  name: 'Portugal',
  flag: '🇵🇹',
  hint: 'Lisbon · Porto · Algarve'
}, {
  name: 'Netherlands',
  flag: '🇳🇱',
  hint: 'Amsterdam · Tulips · Windmills'
}, {
  name: 'Germany',
  flag: '🇩🇪',
  hint: 'Berlin · Munich · Black Forest'
}, {
  name: 'Austria',
  flag: '🇦🇹',
  hint: 'Vienna · Salzburg · Alps'
}, {
  name: 'Czech Republic',
  flag: '🇨🇿',
  hint: 'Prague · Castles · Beer'
}, {
  name: 'Hungary',
  flag: '🇭🇺',
  hint: 'Budapest · Thermal Baths'
}, {
  name: 'Croatia',
  flag: '🇭🇷',
  hint: 'Dubrovnik · Plitvice · Adriatic'
}, {
  name: 'Poland',
  flag: '🇵🇱',
  hint: 'Kraków · Warsaw · History'
}, {
  name: 'Norway',
  flag: '🇳🇴',
  hint: 'Fjords · Northern Lights · Bergen'
}, {
  name: 'Sweden',
  flag: '🇸🇪',
  hint: 'Stockholm · Nature · Design'
}, {
  name: 'Denmark',
  flag: '🇩🇰',
  hint: 'Copenhagen · Design · Hygge'
}, {
  name: 'Finland',
  flag: '🇫🇮',
  hint: 'Northern Lights · Saunas · Lapland'
}, {
  name: 'Iceland',
  flag: '🇮🇸',
  hint: 'Northern Lights · Glaciers · Geysers'
}, {
  name: 'Ireland',
  flag: '🇮🇪',
  hint: 'Dublin · Cliffs of Moher · Pubs'
}, {
  name: 'United Kingdom',
  flag: '🇬🇧',
  hint: 'London · Scotland · Lake District'
}, {
  name: 'Belgium',
  flag: '🇧🇪',
  hint: 'Brussels · Bruges · Chocolate'
}, {
  name: 'Romania',
  flag: '🇷🇴',
  hint: 'Transylvania · Castles · Bucovina'
}, {
  name: 'Bulgaria',
  flag: '🇧🇬',
  hint: 'Sofia · Black Sea · Rhodopes'
}, {
  name: 'Serbia',
  flag: '🇷🇸',
  hint: 'Belgrade · Novi Sad · Danube'
}, {
  name: 'Slovenia',
  flag: '🇸🇮',
  hint: 'Lake Bled · Ljubljana · Triglav'
}, {
  name: 'Malta',
  flag: '🇲🇹',
  hint: 'Valletta · Blue Lagoon · History'
}, {
  name: 'Cyprus',
  flag: '🇨🇾',
  hint: 'Paphos · Beaches · Ancient Ruins'
}, {
  name: 'Russia',
  flag: '🇷🇺',
  hint: 'Moscow · St. Petersburg · Trans-Siberian'
},
// ── Africa ─────────────────────────────────────────────────
{
  name: 'Morocco',
  flag: '🇲🇦',
  hint: 'Marrakech · Sahara · Medinas'
}, {
  name: 'Egypt',
  flag: '🇪🇬',
  hint: 'Pyramids · Nile · Red Sea'
}, {
  name: 'South Africa',
  flag: '🇿🇦',
  hint: 'Cape Town · Safari · Wine'
}, {
  name: 'Kenya',
  flag: '🇰🇪',
  hint: 'Safari · Maasai Mara · Nairobi'
}, {
  name: 'Tanzania',
  flag: '🇹🇿',
  hint: 'Serengeti · Zanzibar · Kilimanjaro'
}, {
  name: 'Mauritius',
  flag: '🇲🇺',
  hint: 'Beaches · Luxury · Indian Ocean'
}, {
  name: 'Seychelles',
  flag: '🇸🇨',
  hint: 'Pristine Beaches · Coral · Luxury'
}, {
  name: 'Rwanda',
  flag: '🇷🇼',
  hint: 'Gorilla Trekking · Kigali · Volcanoes'
}, {
  name: 'Zimbabwe',
  flag: '🇿🇼',
  hint: 'Victoria Falls · Safari · Ruins'
}, {
  name: 'Tunisia',
  flag: '🇹🇳',
  hint: 'Carthage · Sahara · Medina'
}, {
  name: 'Ethiopia',
  flag: '🇪🇹',
  hint: 'Lalibela · Danakil · Coffee'
},
// ── Americas ───────────────────────────────────────────────
{
  name: 'Mexico',
  flag: '🇲🇽',
  hint: 'Cancún · Mexico City · Pyramids'
}, {
  name: 'Costa Rica',
  flag: '🇨🇷',
  hint: 'Rainforest · Volcanoes · Beaches'
}, {
  name: 'Cuba',
  flag: '🇨🇺',
  hint: 'Havana · Vintage Cars · Cigars'
}, {
  name: 'Colombia',
  flag: '🇨🇴',
  hint: 'Bogotá · Cartagena · Coffee'
}, {
  name: 'Peru',
  flag: '🇵🇪',
  hint: 'Machu Picchu · Amazon · Cusco'
}, {
  name: 'Brazil',
  flag: '🇧🇷',
  hint: 'Rio · Amazon · Iguazu Falls'
}, {
  name: 'Argentina',
  flag: '🇦🇷',
  hint: 'Buenos Aires · Patagonia · Wine'
}, {
  name: 'Chile',
  flag: '🇨🇱',
  hint: 'Atacama · Patagonia · Easter Island'
}, {
  name: 'Ecuador',
  flag: '🇪🇨',
  hint: 'Galápagos · Quito · Amazon'
}, {
  name: 'Canada',
  flag: '🇨🇦',
  hint: 'Toronto · Vancouver · Banff · Niagara'
}, {
  name: 'USA',
  flag: '🇺🇸',
  hint: 'New York · LA · Miami · Grand Canyon'
}, {
  name: 'Dominican Republic',
  flag: '🇩🇴',
  hint: 'Punta Cana · Beaches · All-Inclusive'
},
// ── Oceania ────────────────────────────────────────────────
{
  name: 'Australia',
  flag: '🇦🇺',
  hint: 'Sydney · Melbourne · Great Barrier Reef'
}, {
  name: 'New Zealand',
  flag: '🇳🇿',
  hint: 'Auckland · Fjords · Lord of the Rings'
}, {
  name: 'Fiji',
  flag: '🇫🇯',
  hint: 'Coral Reefs · Overwater Bures · Islands'
}];
var DEPARTURE_CITIES = [
// ── India ──────────────────────────────────────────────────
{
  name: 'Mumbai',
  code: 'BOM',
  hint: 'Chhatrapati Shivaji International'
}, {
  name: 'Delhi',
  code: 'DEL',
  hint: 'Indira Gandhi International'
}, {
  name: 'Bangalore',
  code: 'BLR',
  hint: 'Kempegowda International'
}, {
  name: 'Hyderabad',
  code: 'HYD',
  hint: 'Rajiv Gandhi International'
}, {
  name: 'Chennai',
  code: 'MAA',
  hint: 'Chennai International'
}, {
  name: 'Kolkata',
  code: 'CCU',
  hint: 'Netaji Subhas Chandra Bose'
}, {
  name: 'Pune',
  code: 'PNQ',
  hint: 'Pune Airport'
}, {
  name: 'Ahmedabad',
  code: 'AMD',
  hint: 'Sardar Vallabhbhai Patel'
}, {
  name: 'Kochi',
  code: 'COK',
  hint: 'Cochin International'
}, {
  name: 'Goa',
  code: 'GOI',
  hint: 'Mopa International'
}, {
  name: 'Jaipur',
  code: 'JAI',
  hint: 'Jaipur International'
}, {
  name: 'Lucknow',
  code: 'LKO',
  hint: 'Chaudhary Charan Singh'
}, {
  name: 'Chandigarh',
  code: 'IXC',
  hint: 'Chandigarh International'
}, {
  name: 'Indore',
  code: 'IDR',
  hint: 'Devi Ahilyabai Holkar'
}, {
  name: 'Nagpur',
  code: 'NAG',
  hint: 'Dr. Babasaheb Ambedkar'
}, {
  name: 'Coimbatore',
  code: 'CJB',
  hint: 'Coimbatore International'
}, {
  name: 'Visakhapatnam',
  code: 'VTZ',
  hint: 'Visakhapatnam Airport'
}, {
  name: 'Thiruvananthapuram',
  code: 'TRV',
  hint: 'Trivandrum International'
},
// ── International hubs ─────────────────────────────────────
{
  name: 'Dubai',
  code: 'DXB',
  hint: 'Dubai International'
}, {
  name: 'Singapore',
  code: 'SIN',
  hint: 'Changi Airport'
}, {
  name: 'Bangkok',
  code: 'BKK',
  hint: 'Suvarnabhumi Airport'
}, {
  name: 'Kuala Lumpur',
  code: 'KUL',
  hint: 'KL International'
}, {
  name: 'London',
  code: 'LHR',
  hint: 'Heathrow Airport'
}, {
  name: 'New York',
  code: 'JFK',
  hint: 'John F. Kennedy International'
}, {
  name: 'Sydney',
  code: 'SYD',
  hint: 'Kingsford Smith Airport'
}, {
  name: 'Toronto',
  code: 'YYZ',
  hint: 'Pearson International'
}, {
  name: 'Hong Kong',
  code: 'HKG',
  hint: 'Hong Kong International'
}, {
  name: 'Tokyo',
  code: 'NRT',
  hint: 'Narita International'
}];
var TRAVEL_STYLES = [{
  id: 'adventure',
  label: 'Adventure',
  icon: 'mountain'
}, {
  id: 'cultural',
  label: 'Cultural',
  icon: 'landmark'
}, {
  id: 'relaxation',
  label: 'Relaxation',
  icon: 'sun'
}, {
  id: 'food',
  label: 'Food & Dining',
  icon: 'utensils'
}, {
  id: 'romantic',
  label: 'Romantic',
  icon: 'heart'
}, {
  id: 'family',
  label: 'Family',
  icon: 'users'
}];
var TRANSPORT_OPTIONS = [{
  id: 'any',
  label: 'Any',
  icon: 'sparkles'
}, {
  id: 'flight',
  label: 'Flight',
  icon: 'plane'
}, {
  id: 'train',
  label: 'Train',
  icon: 'train-front'
}, {
  id: 'bus',
  label: 'Bus',
  icon: 'bus'
}, {
  id: 'car',
  label: 'Car',
  icon: 'car'
}];

// Worldwide place search (server proxies Photon/Geoapify). Debounced; the
// curated list is shown while the field is empty or very short.
function usePlaceSearch(query, kind) {
  var _useState = useState(null),
    _useState2 = _slicedToArray(_useState, 2),
    results = _useState2[0],
    setResults = _useState2[1];
  useEffect(function () {
    var q = query.trim();
    if (q.length < 2) {
      setResults(null);
      return;
    }
    var live = true;
    var t = setTimeout(function () {
      Voya.api("/api/places/autocomplete?kind=".concat(kind, "&q=").concat(encodeURIComponent(q))).then(function (r) {
        if (live) setResults(r.ok ? r.data.results : []);
      });
    }, 250);
    return function () {
      live = false;
      clearTimeout(t);
    };
  }, [query, kind]);
  return results;
}
var BUDGET_OPTIONS = ['₹30,000', '₹50,000', '₹75,000', '₹1,00,000', '₹1,50,000+'];
var MAX_TRIP_DAYS = 14;
var todayISO = function todayISO() {
  var d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};
function PlanForm(_ref) {
  var onGenerate = _ref.onGenerate,
    error = _ref.error,
    initial = _ref.initial;
  var init = initial || {};
  var _useState3 = useState(init.dest || ''),
    _useState4 = _slicedToArray(_useState3, 2),
    dest = _useState4[0],
    setDest = _useState4[1];
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    showSugg = _useState6[0],
    setShowSugg = _useState6[1];
  var _useState7 = useState(init.from || ''),
    _useState8 = _slicedToArray(_useState7, 2),
    from = _useState8[0],
    setFrom = _useState8[1];
  var _useState9 = useState(false),
    _useState0 = _slicedToArray(_useState9, 2),
    showFromSugg = _useState0[0],
    setShowFromSugg = _useState0[1];
  var _useState1 = useState(init.startDate || ''),
    _useState10 = _slicedToArray(_useState1, 2),
    startDate = _useState10[0],
    setStartDate = _useState10[1];
  var _useState11 = useState(init.endDate || ''),
    _useState12 = _slicedToArray(_useState11, 2),
    endDate = _useState12[0],
    setEndDate = _useState12[1];
  var _useState13 = useState(init.budget || '₹50,000'),
    _useState14 = _slicedToArray(_useState13, 2),
    budget = _useState14[0],
    setBudget = _useState14[1];
  var _useState15 = useState(init.travelers || 2),
    _useState16 = _slicedToArray(_useState15, 2),
    travelers = _useState16[0],
    setTravelers = _useState16[1];
  var _useState17 = useState(init.styles || ['cultural', 'food']),
    _useState18 = _slicedToArray(_useState17, 2),
    styles = _useState18[0],
    setStyles = _useState18[1];
  var _useState19 = useState(init.transport || 'any'),
    _useState20 = _slicedToArray(_useState19, 2),
    transport = _useState20[0],
    setTransport = _useState20[1];
  var _useState21 = useState(init.flag || ''),
    _useState22 = _slicedToArray(_useState21, 2),
    destFlag = _useState22[0],
    setDestFlag = _useState22[1];
  var _useState23 = useState(''),
    _useState24 = _slicedToArray(_useState23, 2),
    formError = _useState24[0],
    setFormError = _useState24[1];
  var destRemote = usePlaceSearch(showSugg ? dest : '', 'destination');
  var fromRemote = usePlaceSearch(showFromSugg ? from : '', 'departure');
  // Curated picks that match what's typed come first, then worldwide results.
  var curatedDest = DESTINATIONS_LIST.filter(function (d) {
    return dest.length === 0 || d.name.toLowerCase().includes(dest.toLowerCase());
  }).map(function (d) {
    return {
      key: 'c-' + d.name,
      title: d.name,
      sub: d.hint,
      badge: d.flag,
      value: d.name,
      flag: d.flag
    };
  });
  var curatedFrom = DEPARTURE_CITIES.filter(function (d) {
    return from.length === 0 || d.name.toLowerCase().includes(from.toLowerCase()) || d.code.toLowerCase().includes(from.toLowerCase());
  }).map(function (d) {
    return {
      key: 'c-' + d.code,
      title: d.name,
      sub: d.hint,
      code: d.code,
      value: "".concat(d.name, " (").concat(d.code, ")")
    };
  });
  var remoteItems = function remoteItems(list) {
    return (list || []).map(function (r) {
      return {
        key: "r-".concat(r.name, "-").concat(r.detail),
        title: r.name,
        sub: r.detail || r.type,
        badge: r.flag,
        flag: r.flag,
        value: r.detail ? "".concat(r.name, ", ").concat(r.detail.split(', ').slice(-1)[0]) : r.name
      };
    });
  };
  var mergeItems = function mergeItems(curated, remote) {
    var seen = new Set(curated.map(function (c) {
      return c.title.toLowerCase();
    }));
    return [].concat(_toConsumableArray(curated.slice(0, 3)), _toConsumableArray(remoteItems(remote).filter(function (r) {
      return !seen.has(r.title.toLowerCase());
    }))).slice(0, 7);
  };
  var filtered = dest.trim().length < 2 ? curatedDest.slice(0, 6) : mergeItems(curatedDest, destRemote);
  var filteredFrom = from.trim().length < 2 ? curatedFrom.slice(0, 6) : mergeItems(curatedFrom, fromRemote);
  var toggleStyle = function toggleStyle(id) {
    return setStyles(function (prev) {
      return prev.includes(id) ? prev.filter(function (s) {
        return s !== id;
      }) : [].concat(_toConsumableArray(prev), [id]);
    });
  };
  var canGenerate = dest.trim().length > 0 && startDate && endDate;
  var handleSubmit = function handleSubmit() {
    if (!dest.trim()) {
      setFormError('Pick a destination first.');
      return;
    }
    if (!startDate || !endDate) {
      setFormError('Pick your start and end dates.');
      return;
    }
    if (startDate < todayISO()) {
      setFormError('Start date can\'t be in the past.');
      return;
    }
    if (endDate < startDate) {
      setFormError('End date must be on or after the start date.');
      return;
    }
    var days = Math.round((new Date(endDate) - new Date(startDate)) / 86400000) + 1;
    if (days > MAX_TRIP_DAYS) {
      setFormError("Trips can be at most ".concat(MAX_TRIP_DAYS, " days. Pick a shorter range."));
      return;
    }
    setFormError('');
    var styleLabels = TRAVEL_STYLES.filter(function (s) {
      return styles.includes(s.id);
    }).map(function (s) {
      return s.label;
    });
    onGenerate({
      dest: dest.trim(),
      from: from.trim(),
      startDate: startDate,
      endDate: endDate,
      budget: budget,
      travelers: travelers,
      styles: styles,
      styleLabels: styleLabels,
      transport: transport,
      flag: destFlag
    });
  };
  useEffect(function () {
    if (window.lucide) window.lucide.createIcons();
  });
  var inputStyle = {
    width: '100%',
    border: "1.5px solid ".concat(C.borderDefault),
    borderRadius: 14,
    outline: 'none',
    fontFamily: C.fb,
    fontSize: 14,
    color: C.ink,
    background: C.sky,
    transition: 'border-color 150ms'
  };
  var labelStyle = {
    display: 'block',
    fontFamily: C.fd,
    fontWeight: 700,
    fontSize: 13,
    color: C.navy,
    marginBottom: 8,
    letterSpacing: '-0.01em'
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "v-main",
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '40px 52px 60px',
      background: C.cream
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: C.ocean,
      marginBottom: 8
    }
  }, "AI TRIP PLANNER"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 34,
      color: C.navy,
      margin: 0,
      letterSpacing: '-0.02em',
      lineHeight: 1.1
    }
  }, "Plan your perfect trip"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: C.fb,
      fontSize: 15,
      color: C.fg3,
      marginTop: 8,
      lineHeight: 1.5
    }
  }, "Tell Voya where and when you want to go, and it will draft the whole trip.")), /*#__PURE__*/React.createElement("div", {
    className: "m-pad",
    style: {
      background: '#fff',
      borderRadius: 24,
      padding: '32px 36px',
      boxShadow: '0 4px 20px rgba(12,68,124,0.07)',
      display: 'flex',
      flexDirection: 'column',
      gap: 28,
      maxWidth: 680
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "m-stack",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: labelStyle
  }, "Departing from"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 14,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plane-takeoff",
    size: 16,
    color: C.ocean
  })), /*#__PURE__*/React.createElement("input", {
    value: from,
    onChange: function onChange(e) {
      setFrom(e.target.value);
      setShowFromSugg(true);
    },
    onFocus: function onFocus() {
      return setShowFromSugg(true);
    },
    onBlur: function onBlur() {
      return setTimeout(function () {
        return setShowFromSugg(false);
      }, 150);
    },
    placeholder: "Your city or airport",
    style: _objectSpread(_objectSpread({}, inputStyle), {}, {
      padding: '13px 16px 13px 42px',
      fontSize: 15,
      fontFamily: C.fd,
      fontWeight: 600
    })
  }), showFromSugg && filteredFrom.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 'calc(100% + 6px)',
      left: 0,
      right: 0,
      zIndex: 100,
      background: '#fff',
      borderRadius: 16,
      overflow: 'hidden',
      boxShadow: '0 8px 28px rgba(12,68,124,0.14)',
      border: "1px solid ".concat(C.borderSoft)
    }
  }, filteredFrom.map(function (d) {
    return /*#__PURE__*/React.createElement("div", {
      key: d.key,
      onMouseDown: function onMouseDown() {
        setFrom(d.value);
        setShowFromSugg(false);
      },
      style: {
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        cursor: 'pointer'
      },
      onMouseEnter: function onMouseEnter(e) {
        return e.currentTarget.style.background = C.sky;
      },
      onMouseLeave: function onMouseLeave(e) {
        return e.currentTarget.style.background = '#fff';
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 32,
        height: 32,
        borderRadius: 8,
        background: 'rgba(55,138,221,0.10)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }
    }, d.code ? /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 10,
        color: C.ocean
      }
    }, d.code) : /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 16
      }
    }, d.badge)), /*#__PURE__*/React.createElement("div", {
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 13,
        color: C.navy
      }
    }, d.title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fb,
        fontSize: 11,
        color: C.fg3,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, d.sub)));
  })))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: labelStyle
  }, "Destination"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 14,
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 17,
    color: C.ocean
  })), /*#__PURE__*/React.createElement("input", {
    value: dest,
    onChange: function onChange(e) {
      setDest(e.target.value);
      setDestFlag('');
      setShowSugg(true);
      setFormError('');
    },
    onFocus: function onFocus() {
      return setShowSugg(true);
    },
    onBlur: function onBlur() {
      return setTimeout(function () {
        return setShowSugg(false);
      }, 150);
    },
    placeholder: "Where do you want to go?",
    style: _objectSpread(_objectSpread({}, inputStyle), {}, {
      padding: '13px 16px 13px 42px',
      fontSize: 16,
      fontFamily: C.fd,
      fontWeight: 600
    })
  })), showSugg && filtered.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 'calc(100% + 6px)',
      left: 0,
      right: 0,
      zIndex: 100,
      background: '#fff',
      borderRadius: 16,
      overflow: 'hidden',
      boxShadow: '0 8px 28px rgba(12,68,124,0.14)',
      border: "1px solid ".concat(C.borderSoft)
    }
  }, filtered.map(function (d) {
    return /*#__PURE__*/React.createElement("div", {
      key: d.key,
      onMouseDown: function onMouseDown() {
        setDest(d.value);
        setDestFlag(d.flag || '');
        setShowSugg(false);
      },
      style: {
        padding: '11px 16px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        cursor: 'pointer'
      },
      onMouseEnter: function onMouseEnter(e) {
        return e.currentTarget.style.background = C.sky;
      },
      onMouseLeave: function onMouseLeave(e) {
        return e.currentTarget.style.background = '#fff';
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 22
      }
    }, d.badge), /*#__PURE__*/React.createElement("div", {
      style: {
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 14,
        color: C.navy
      }
    }, d.title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fb,
        fontSize: 12,
        color: C.fg3,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, d.sub)));
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "m-stack",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 16
    }
  }, [{
    label: 'Start date',
    val: startDate,
    set: setStartDate,
    min: todayISO()
  }, {
    label: 'End date',
    val: endDate,
    set: setEndDate,
    min: startDate || todayISO()
  }].map(function (_ref2) {
    var label = _ref2.label,
      val = _ref2.val,
      set = _ref2.set,
      min = _ref2.min;
    return /*#__PURE__*/React.createElement("div", {
      key: label
    }, /*#__PURE__*/React.createElement("label", {
      style: labelStyle
    }, label), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: 12,
        top: '50%',
        transform: 'translateY(-50%)',
        pointerEvents: 'none',
        display: 'flex'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 16,
      color: C.ocean
    })), /*#__PURE__*/React.createElement("input", {
      type: "date",
      value: val,
      min: min,
      onChange: function onChange(e) {
        set(e.target.value);
        setFormError('');
      },
      style: _objectSpread(_objectSpread({}, inputStyle), {}, {
        padding: '12px 14px 12px 38px',
        cursor: 'pointer'
      })
    })));
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: labelStyle
  }, "Budget"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, BUDGET_OPTIONS.map(function (b) {
    var on = budget === b;
    return /*#__PURE__*/React.createElement("button", {
      key: b,
      onClick: function onClick() {
        return setBudget(b);
      },
      style: {
        padding: '8px 18px',
        borderRadius: 99,
        border: "1.5px solid ".concat(on ? C.ocean : C.borderDefault),
        background: on ? 'rgba(55,138,221,0.10)' : '#fff',
        color: on ? C.ocean : C.fg2,
        fontFamily: C.fd,
        fontWeight: 600,
        fontSize: 13,
        cursor: 'pointer',
        transition: 'all 140ms'
      }
    }, b);
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: labelStyle
  }, "Number of travelers"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      border: "1.5px solid ".concat(C.borderDefault),
      borderRadius: 14,
      overflow: 'hidden',
      background: C.sky
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setTravelers(function (t) {
        return Math.max(1, t - 1);
      });
    },
    style: {
      width: 44,
      height: 44,
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 20,
      color: C.navy,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, "\u2212"), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      textAlign: 'center',
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 18,
      color: C.navy
    }
  }, travelers), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setTravelers(function (t) {
        return Math.min(20, t + 1);
      });
    },
    style: {
      width: 44,
      height: 44,
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 20,
      color: C.navy,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, "+")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 14,
      color: C.fg3
    }
  }, travelers === 1 ? '1 traveler' : "".concat(travelers, " travelers")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: labelStyle
  }, "How are you travelling?"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, TRANSPORT_OPTIONS.map(function (t) {
    var on = transport === t.id;
    return /*#__PURE__*/React.createElement("button", {
      key: t.id,
      onClick: function onClick() {
        return setTransport(t.id);
      },
      "aria-pressed": on,
      style: {
        padding: '8px 16px',
        borderRadius: 99,
        border: "1.5px solid ".concat(on ? C.ocean : C.borderDefault),
        background: on ? 'rgba(55,138,221,0.10)' : '#fff',
        color: on ? C.ocean : C.fg2,
        fontFamily: C.fd,
        fontWeight: 600,
        fontSize: 13,
        cursor: 'pointer',
        transition: 'all 140ms',
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: t.icon,
      size: 13,
      color: on ? C.ocean : C.fg3
    }), t.label);
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: labelStyle
  }, "Travel style ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: C.fg3,
      fontSize: 12
    }
  }, "(pick all that apply)")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, TRAVEL_STYLES.map(function (s) {
    var on = styles.includes(s.id);
    return /*#__PURE__*/React.createElement("button", {
      key: s.id,
      onClick: function onClick() {
        return toggleStyle(s.id);
      },
      style: {
        padding: '8px 16px',
        borderRadius: 99,
        border: "1.5px solid ".concat(on ? C.ocean : C.borderDefault),
        background: on ? 'rgba(55,138,221,0.10)' : '#fff',
        color: on ? C.ocean : C.fg2,
        fontFamily: C.fd,
        fontWeight: 600,
        fontSize: 13,
        cursor: 'pointer',
        transition: 'all 140ms',
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: s.icon,
      size: 13,
      color: on ? C.ocean : C.fg3
    }), s.label);
  }))), /*#__PURE__*/React.createElement(VNotice, null, formError || error), /*#__PURE__*/React.createElement("button", {
    onClick: handleSubmit,
    style: {
      width: '100%',
      padding: '17px',
      borderRadius: 99,
      border: 0,
      cursor: canGenerate ? 'pointer' : 'not-allowed',
      background: canGenerate ? C.amber : C.borderDefault,
      color: '#fff',
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 17,
      letterSpacing: '-0.01em',
      boxShadow: canGenerate ? '0 8px 28px rgba(239,159,39,0.34)' : 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      transition: 'all 200ms',
      opacity: canGenerate ? 1 : 0.45
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 18,
    color: "#fff"
  }), "Generate itinerary", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 18,
    color: "#fff"
  }))));
}
Object.assign(window, {
  PlanForm: PlanForm,
  DESTINATIONS_LIST: DESTINATIONS_LIST
});
