// Generated from frontend/app/plantrip/ItineraryView.jsx by scripts/build_frontend.mjs (Babel 7.29.0). Do not edit.
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// plantrip/ItineraryView.jsx
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect;
var STATUS_CONFIG = {
  upcoming: {
    label: 'Upcoming',
    bg: 'rgba(47,165,106,0.12)',
    color: '#1e7a4d'
  },
  planning: {
    label: 'Planning',
    bg: 'rgba(55,138,221,0.12)',
    color: '#144E8E'
  },
  completed: {
    label: 'Completed',
    bg: 'rgba(44,44,42,0.08)',
    color: '#4A4842'
  },
  wishlist: {
    label: 'Wishlist',
    bg: 'rgba(239,159,39,0.14)',
    color: '#87520A'
  }
};
function ActivityRow(_ref) {
  var act = _ref.act,
    isLast = _ref.isLast;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 0,
      position: 'relative'
    }
  }, !isLast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 56,
      top: 36,
      bottom: -4,
      width: 1,
      background: "linear-gradient(to bottom, ".concat(C.borderDefault, ", transparent)")
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      flexShrink: 0,
      paddingTop: 10,
      fontFamily: C.fb,
      fontSize: 11,
      fontWeight: 600,
      color: C.fg3,
      textAlign: 'right',
      paddingRight: 8,
      letterSpacing: '0.02em'
    }
  }, act.time), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: '50%',
      flexShrink: 0,
      background: 'rgba(55,138,221,0.12)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 4,
      position: 'relative',
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: act.icon,
    size: 14,
    color: C.ocean
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      paddingLeft: 12,
      paddingBottom: isLast ? 0 : 20,
      paddingTop: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 14,
      color: C.navy,
      lineHeight: 1.3
    }
  }, act.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3,
      marginTop: 2,
      lineHeight: 1.4
    }
  }, act.note)));
}
function DayCard(_ref2) {
  var dayData = _ref2.dayData,
    index = _ref2.index;
  var _useState = useState(true),
    _useState2 = _slicedToArray(_useState, 2),
    open = _useState2[0],
    setOpen = _useState2[1];
  var dayColors = ['#378ADD', '#EF9F27', '#2FA56A', '#E8859C', '#6FAAEA'];
  var accent = dayColors[index % dayColors.length];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 20,
      boxShadow: '0 2px 10px rgba(12,68,124,0.07)',
      overflow: 'hidden',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setOpen(function (o) {
        return !o;
      });
    },
    style: {
      width: '100%',
      padding: '16px 20px',
      border: 0,
      background: '#fff',
      cursor: 'pointer',
      textAlign: 'left',
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 12,
      flexShrink: 0,
      background: accent,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 14,
      color: '#fff'
    }
  }, "D", dayData.day)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 16,
      color: C.navy,
      lineHeight: 1.2
    }
  }, dayData.title), dayData.theme && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3,
      marginTop: 2
    }
  }, dayData.theme)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3
    }
  }, dayData.activities.length, " activities"), /*#__PURE__*/React.createElement(Icon, {
    name: open ? 'chevron-up' : 'chevron-down',
    size: 16,
    color: C.fg3
  }))), open && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 20px 20px',
      borderTop: "1px solid ".concat(C.borderSoft)
    }
  }, dayData.activities.map(function (act, i) {
    return /*#__PURE__*/React.createElement(ActivityRow, {
      key: i,
      act: act,
      isLast: i === dayData.activities.length - 1
    });
  })));
}

// ─── Cost Breakdown Card ──────────────────────────────────────
// How the traveller gets there decides the label/icon of the first cost line.
var TRANSPORT_COST_LINE = {
  flight: {
    icon: 'plane',
    label: 'Flights'
  },
  train: {
    icon: 'train-front',
    label: 'Train tickets'
  },
  bus: {
    icon: 'bus',
    label: 'Bus tickets'
  },
  car: {
    icon: 'car',
    label: 'Fuel & tolls'
  },
  any: {
    icon: 'plane',
    label: 'Getting there'
  }
};
function CostBreakdownCard(_ref3) {
  var breakdown = _ref3.breakdown,
    summary = _ref3.summary,
    transport = _ref3.transport,
    onProceed = _ref3.onProceed;
  if (!breakdown) return null;
  var travelLine = TRANSPORT_COST_LINE[transport] || TRANSPORT_COST_LINE.flight;
  var rows = [{
    icon: travelLine.icon,
    label: travelLine.label,
    data: breakdown.flights
  }, {
    icon: 'building-2',
    label: 'Accommodation',
    data: breakdown.accommodation
  }, {
    icon: 'utensils',
    label: 'Food & Dining',
    data: breakdown.food
  }, {
    icon: 'ticket',
    label: 'Activities',
    data: breakdown.activities
  }, {
    icon: 'car',
    label: 'Local Transport',
    data: breakdown.local_transport
  }, {
    icon: 'shopping-bag',
    label: 'Miscellaneous',
    data: breakdown.misc
  }].filter(function (r) {
    var _r$data;
    return (_r$data = r.data) === null || _r$data === void 0 ? void 0 : _r$data.amount;
  });
  if (rows.length === 0) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 24,
      overflow: 'hidden',
      boxShadow: '0 2px 12px rgba(12,68,124,0.08)',
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '22px 28px 16px',
      borderBottom: "1px solid ".concat(C.borderSoft),
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      background: 'rgba(55,138,221,0.10)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "receipt",
    size: 18,
    color: C.ocean
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: C.ocean,
      marginBottom: 1
    }
  }, "TRIP COST"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 18,
      color: C.navy
    }
  }, "Full cost breakdown"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 28px'
    }
  }, rows.map(function (_ref4, i) {
    var icon = _ref4.icon,
      label = _ref4.label,
      data = _ref4.data;
    return /*#__PURE__*/React.createElement("div", {
      key: label,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        padding: '13px 0',
        borderBottom: i < rows.length - 1 ? "1px solid ".concat(C.borderSoft) : 'none'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 36,
        borderRadius: 10,
        background: C.sky,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon,
      size: 15,
      color: C.ocean
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 14,
        color: C.navy
      }
    }, label), data.note && /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fb,
        fontSize: 12,
        color: C.fg3,
        marginTop: 1
      }
    }, data.note)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 15,
        color: C.ink,
        whiteSpace: 'nowrap'
      }
    }, data.amount));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 28px 24px',
      background: C.sky
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3,
      marginBottom: 3
    }
  }, "Total trip cost"), /*#__PURE__*/React.createElement("div", {
    "data-testid": "trip-total",
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 30,
      color: C.navy,
      letterSpacing: '-0.02em'
    }
  }, breakdown.total), summary && summary.budget_formatted && /*#__PURE__*/React.createElement("div", {
    "data-testid": "budget-diff",
    style: {
      fontFamily: C.fb,
      fontWeight: 600,
      fontSize: 13,
      marginTop: 4,
      color: summary.over_budget ? C.danger : C.success
    }
  }, summary.over_budget ? "".concat(summary.remaining_formatted.replace('-', ''), " over your ").concat(summary.budget_formatted, " budget") : summary.remaining === 0 ? "Exactly your ".concat(summary.budget_formatted, " budget") : "".concat(summary.remaining_formatted, " under your ").concat(summary.budget_formatted, " budget"))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3,
      textAlign: 'right',
      maxWidth: 180,
      lineHeight: 1.5
    }
  }, "Each line is a realistic AI estimate; the total is added up by Voya. Check live prices before you book.")), /*#__PURE__*/React.createElement("button", {
    onClick: onProceed,
    style: {
      width: '100%',
      padding: '16px',
      borderRadius: 99,
      border: 0,
      background: "linear-gradient(135deg, ".concat(C.amber, ", #F2B650)"),
      color: '#fff',
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 16,
      letterSpacing: '-0.01em',
      cursor: 'pointer',
      boxShadow: '0 8px 28px rgba(239,159,39,0.38)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      transition: 'transform 140ms, box-shadow 140ms'
    },
    onMouseEnter: function onMouseEnter(e) {
      e.currentTarget.style.transform = 'translateY(-2px)';
      e.currentTarget.style.boxShadow = '0 12px 36px rgba(239,159,39,0.46)';
    },
    onMouseLeave: function onMouseLeave(e) {
      e.currentTarget.style.transform = '';
      e.currentTarget.style.boxShadow = '0 8px 28px rgba(239,159,39,0.38)';
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "credit-card",
    size: 18,
    color: "#fff"
  }), "Proceed to Book", /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 18,
    color: "#fff"
  }))));
}

// ─── Booking Page ────────────────────────────────────────────
// Voya doesn't sell flights or hotels. "Book" means: mark this plan as an
// upcoming trip in My Trips. The cards below summarise the AI estimates.
function BookingPage(_ref5) {
  var _trip$itinerary, _trip$itinerary2, _bd$flights, _bd$flights2, _bd$flights3, _bd$accommodation, _bd$accommodation2, _bd$accommodation3, _bd$activities, _bd$activities2;
  var trip = _ref5.trip,
    savedId = _ref5.savedId,
    onBooked = _ref5.onBooked,
    onClose = _ref5.onClose;
  var bd = trip.costBreakdown || {};
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    confirming = _useState4[0],
    setConfirming = _useState4[1];
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    done = _useState6[0],
    setDone = _useState6[1];
  var _useState7 = useState(''),
    _useState8 = _slicedToArray(_useState7, 2),
    error = _useState8[0],
    setError = _useState8[1];
  var allActs = (trip.itinerary || []).flatMap(function (d) {
    return d.activities || [];
  });
  var flightArr = allActs.find(function (a) {
    return a.icon === 'plane-landing';
  });
  var flightDep = allActs.find(function (a) {
    return a.icon === 'plane-takeoff';
  });
  var hotelCheckIn = (((_trip$itinerary = trip.itinerary) === null || _trip$itinerary === void 0 || (_trip$itinerary = _trip$itinerary[0]) === null || _trip$itinerary === void 0 ? void 0 : _trip$itinerary.activities) || []).find(function (a) {
    return a.icon === 'building-2';
  });
  var skipIcons = new Set(['plane-landing', 'plane-takeoff', 'building-2', 'car', 'bus', 'train-front', 'ship', 'coffee', 'utensils']);
  var topActs = allActs.filter(function (a) {
    return !skipIcons.has(a.icon) && a.name;
  }).slice(0, 5);
  var start = fmtDate(trip.startDate);
  var end = fmtDate(trip.endDate);
  var handleBookAll = /*#__PURE__*/function () {
    var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var r, _t;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (!(confirming || done)) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            setConfirming(true);
            setError('');
            if (!savedId) {
              _context.n = 3;
              break;
            }
            _context.n = 2;
            return Voya.api("/api/update-trip-status/".concat(savedId), {
              method: 'PATCH',
              body: {
                status: 'upcoming'
              }
            });
          case 2:
            _t = _context.v;
            _context.n = 5;
            break;
          case 3:
            _context.n = 4;
            return Voya.api('/api/save-trip', {
              method: 'POST',
              body: {
                trip: _objectSpread(_objectSpread({}, trip), {}, {
                  status: 'upcoming'
                })
              }
            });
          case 4:
            _t = _context.v;
          case 5:
            r = _t;
            setConfirming(false);
            if (r.ok) {
              _context.n = 6;
              break;
            }
            setError(r.error);
            return _context.a(2);
          case 6:
            setDone(true);
            if (onBooked) onBooked(r.data.trip);
          case 7:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function handleBookAll() {
      return _ref6.apply(this, arguments);
    };
  }();
  var cardStyle = {
    background: done ? 'rgba(47,165,106,0.05)' : '#fff',
    borderRadius: 20,
    padding: '20px 22px',
    marginBottom: 14,
    border: "1.5px solid ".concat(done ? 'rgba(47,165,106,0.25)' : C.borderSoft),
    transition: 'all 280ms'
  };
  var sectionLabel = function sectionLabel(label, icon, accentColor) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 30,
        height: 30,
        borderRadius: 8,
        background: done ? 'rgba(47,165,106,0.12)' : "".concat(accentColor, "18"),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon,
      size: 14,
      color: done ? '#1e7a4d' : accentColor
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 11,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: done ? '#1e7a4d' : accentColor
      }
    }, label), /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto',
        fontFamily: C.fb,
        fontSize: 11,
        color: C.fg3
      }
    }, "Estimate"));
  };
  if (done) return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: 'rgba(7,24,50,0.72)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 28,
      padding: '48px 40px',
      maxWidth: 420,
      width: '100%',
      textAlign: 'center',
      boxShadow: '0 32px 64px rgba(7,24,50,0.3)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 72,
      height: 72,
      borderRadius: '50%',
      background: 'linear-gradient(135deg,#2FA56A,#1a8a53)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 24px',
      boxShadow: '0 12px 32px rgba(47,165,106,0.28)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "check",
    size: 32,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 28,
      color: C.navy,
      marginBottom: 10
    }
  }, "Trip saved as upcoming!"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 15,
      color: C.fg2,
      lineHeight: 1.6,
      marginBottom: 28
    }
  }, "Your ", trip.destination, " trip is now in My Trips as Upcoming, with the full itinerary and cost estimate."), /*#__PURE__*/React.createElement("div", {
    style: {
      background: C.sky,
      borderRadius: 16,
      padding: '14px 18px',
      marginBottom: 28,
      textAlign: 'left'
    }
  }, [{
    icon: 'calendar',
    label: start ? "".concat(start, " \u2013 ").concat(end) : "".concat(trip.days, " days")
  }, {
    icon: 'map',
    label: "".concat(((_trip$itinerary2 = trip.itinerary) === null || _trip$itinerary2 === void 0 ? void 0 : _trip$itinerary2.length) || trip.days, " day-by-day plan saved")
  }, {
    icon: 'check-circle',
    label: "Estimated total ".concat(bd.total || trip.budget)
  }].map(function (m, i, arr) {
    return /*#__PURE__*/React.createElement("div", {
      key: m.icon,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 9,
        padding: '7px 0',
        borderBottom: i < arr.length - 1 ? "1px solid ".concat(C.borderSoft) : 'none'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: m.icon,
      size: 14,
      color: "#2FA56A"
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: C.fb,
        fontSize: 13,
        color: C.fg2
      }
    }, m.label));
  })), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      window.location.href = '/app/trips';
    },
    style: {
      width: '100%',
      padding: '14px',
      borderRadius: 99,
      border: 0,
      background: C.amber,
      color: '#fff',
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 15,
      cursor: 'pointer',
      boxShadow: '0 8px 24px rgba(239,159,39,0.32)'
    }
  }, "View in My Trips \u2192"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      marginTop: 12,
      background: 'none',
      border: 0,
      cursor: 'pointer',
      fontFamily: C.fb,
      fontWeight: 600,
      fontSize: 14,
      color: C.fg3
    }
  }, "Back to itinerary")));
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: 'rgba(7,24,50,0.72)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: C.cream,
      borderRadius: 28,
      width: '100%',
      maxWidth: 600,
      maxHeight: '94vh',
      overflowY: 'auto',
      boxShadow: '0 32px 64px rgba(7,24,50,0.3)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: trip.gradient,
      borderRadius: '28px 28px 0 0',
      padding: '22px 26px 24px'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      background: 'rgba(255,255,255,0.18)',
      border: 0,
      borderRadius: 10,
      padding: '6px 14px',
      cursor: 'pointer',
      color: '#fff',
      fontFamily: C.fb,
      fontWeight: 600,
      fontSize: 13,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-left",
    size: 14,
    color: "#fff"
  }), " Back to itinerary"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 26,
      marginBottom: 4
    }
  }, trip.flag), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 24,
      color: '#fff',
      marginBottom: 3
    }
  }, trip.destination, " Trip"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: 'rgba(255,255,255,0.70)'
    }
  }, start, " \u2013 ", end, " \xB7 ", trip.travelers, " traveler", trip.travelers === 1 ? '' : 's', " \xB7 ", trip.days, " days")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 24px'
    }
  }, (bd.flights || flightArr || flightDep) && /*#__PURE__*/React.createElement("div", {
    style: cardStyle
  }, sectionLabel('Flights', 'plane', C.ocean), ((_bd$flights = bd.flights) === null || _bd$flights === void 0 ? void 0 : _bd$flights.note) && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 15,
      color: C.navy,
      marginBottom: 8
    }
  }, bd.flights.note.split('·')[0].trim()), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      marginBottom: 14
    }
  }, flightArr && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plane-landing",
    size: 13,
    color: C.fg3,
    style: {
      marginTop: 2
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.fg2
    }
  }, /*#__PURE__*/React.createElement("b", null, "Arrival:"), " ", flightArr.name, flightArr.note ? " \u2014 ".concat(flightArr.note.split('·')[0].trim()) : '')), flightDep && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plane-takeoff",
    size: 13,
    color: C.fg3,
    style: {
      marginTop: 2
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.fg2
    }
  }, /*#__PURE__*/React.createElement("b", null, "Departure:"), " ", flightDep.name, flightDep.note ? " \u2014 ".concat(flightDep.note.split('·')[0].trim()) : '')), ((_bd$flights2 = bd.flights) === null || _bd$flights2 === void 0 ? void 0 : _bd$flights2.note) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13,
    color: C.fg3
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3
    }
  }, bd.flights.note))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 22,
      color: C.navy
    }
  }, (_bd$flights3 = bd.flights) === null || _bd$flights3 === void 0 ? void 0 : _bd$flights3.amount)), (bd.accommodation || hotelCheckIn) && /*#__PURE__*/React.createElement("div", {
    style: cardStyle
  }, sectionLabel('Stay', 'building-2', C.amber), ((_bd$accommodation = bd.accommodation) === null || _bd$accommodation === void 0 ? void 0 : _bd$accommodation.note) && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 15,
      color: C.navy,
      marginBottom: 8
    }
  }, bd.accommodation.note.split('·')[0].trim()), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      marginBottom: 14
    }
  }, hotelCheckIn && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "key",
    size: 13,
    color: C.fg3,
    style: {
      marginTop: 2
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.fg2
    }
  }, hotelCheckIn.name, hotelCheckIn.note ? " \u2014 ".concat(hotelCheckIn.note.split('·')[0].trim()) : '')), start && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "calendar",
    size: 13,
    color: C.fg3
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.fg2
    }
  }, "Check-in ", start, " \xB7 Check-out ", end)), ((_bd$accommodation2 = bd.accommodation) === null || _bd$accommodation2 === void 0 ? void 0 : _bd$accommodation2.note) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13,
    color: C.fg3
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3
    }
  }, bd.accommodation.note))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 22,
      color: C.navy
    }
  }, (_bd$accommodation3 = bd.accommodation) === null || _bd$accommodation3 === void 0 ? void 0 : _bd$accommodation3.amount)), (topActs.length > 0 || bd.activities) && /*#__PURE__*/React.createElement("div", {
    style: cardStyle
  }, sectionLabel('Activities & Experiences', 'compass', C.navy), topActs.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      marginBottom: 14
    }
  }, topActs.map(function (act, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 9
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 24,
        height: 24,
        borderRadius: 7,
        background: C.sky,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        marginTop: 1
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: act.icon || 'map-pin',
      size: 11,
      color: C.ocean
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 600,
        fontSize: 13,
        color: C.navy
      }
    }, act.name), act.note && /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fb,
        fontSize: 11,
        color: C.fg3,
        marginTop: 1
      }
    }, act.note.split('·')[0].trim())));
  }), ((_bd$activities = bd.activities) === null || _bd$activities === void 0 ? void 0 : _bd$activities.note) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 13,
    color: C.fg3
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3
    }
  }, bd.activities.note))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 22,
      color: C.navy
    }
  }, (_bd$activities2 = bd.activities) === null || _bd$activities2 === void 0 ? void 0 : _bd$activities2.amount)), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 20,
      padding: '20px 22px',
      border: "1.5px solid ".concat(C.borderDefault)
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3,
      marginBottom: 3
    }
  }, "Estimated total"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 28,
      color: C.navy,
      letterSpacing: '-0.02em'
    }
  }, bd.total || trip.budget)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3,
      alignItems: 'flex-end'
    }
  }, [bd.flights, bd.accommodation, bd.activities].filter(Boolean).map(function (item, i) {
    return /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        fontFamily: C.fb,
        fontSize: 11,
        color: C.fg3
      }
    }, item.amount);
  }))), /*#__PURE__*/React.createElement("button", {
    onClick: handleBookAll,
    disabled: confirming,
    style: {
      width: '100%',
      padding: '15px',
      borderRadius: 99,
      border: 0,
      background: "linear-gradient(135deg,".concat(C.amber, ",#F2B650)"),
      color: '#fff',
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 16,
      cursor: confirming ? 'default' : 'pointer',
      opacity: confirming ? 0.75 : 1,
      boxShadow: '0 8px 28px rgba(239,159,39,0.38)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      transition: 'all 220ms'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: confirming ? 'loader' : 'zap',
    size: 18,
    color: "#fff"
  }), confirming ? 'Saving…' : 'Book it all'), /*#__PURE__*/React.createElement(VNotice, {
    style: {
      textAlign: 'center',
      marginTop: 10
    }
  }, error), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: C.fb,
      fontSize: 11,
      color: C.fg3,
      textAlign: 'center',
      marginTop: 10,
      lineHeight: 1.5
    }
  }, "Voya doesn't take payments. This saves the trip to My Trips as Upcoming so you can book each part yourself.")))));
}
function itineraryAsText(t) {
  var _t$costBreakdown;
  var lines = ["".concat(t.flag || '', " ").concat(t.destination, " Trip").trim(), t.cities, ''];
  (t.itinerary || []).forEach(function (d) {
    lines.push("Day ".concat(d.day, ": ").concat(d.title));
    (d.activities || []).forEach(function (a) {
      return lines.push("  ".concat(a.time ? a.time + ' ' : '').concat(a.name).concat(a.note ? ' — ' + a.note : ''));
    });
    lines.push('');
  });
  if ((_t$costBreakdown = t.costBreakdown) !== null && _t$costBreakdown !== void 0 && _t$costBreakdown.total) lines.push("Estimated total: ".concat(t.costBreakdown.total));
  lines.push('', 'Planned with Voya');
  return lines.join('\n');
}

// ─── Itinerary View ───────────────────────────────────────────
function ItineraryView(_ref7) {
  var trip = _ref7.trip,
    formData = _ref7.formData,
    onBack = _ref7.onBack,
    isSaved = _ref7.isSaved;
  var _useState9 = useState(trip || formData),
    _useState0 = _slicedToArray(_useState9, 2),
    current = _useState0[0],
    setCurrent = _useState0[1];
  var _useState1 = useState(isSaved && trip ? trip.id : null),
    _useState10 = _slicedToArray(_useState1, 2),
    savedId = _useState10[0],
    setSavedId = _useState10[1];
  var _useState11 = useState(false),
    _useState12 = _slicedToArray(_useState11, 2),
    saving = _useState12[0],
    setSaving = _useState12[1];
  var _useState13 = useState(false),
    _useState14 = _slicedToArray(_useState13, 2),
    showBooking = _useState14[0],
    setShowBooking = _useState14[1];
  var _useToast = useToast(),
    _useToast2 = _slicedToArray(_useToast, 2),
    toast = _useToast2[0],
    showToast = _useToast2[1];
  useEffect(function () {
    if (window.lucide) window.lucide.createIcons();
  });
  if (!current) return null;
  var displayTrip = current;
  var saved = Boolean(savedId);
  var st = STATUS_CONFIG[displayTrip.status] || STATUS_CONFIG.planning;
  var handleSave = /*#__PURE__*/function () {
    var _ref8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var r;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (!(saved || saving)) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            setSaving(true);
            _context2.n = 2;
            return Voya.api('/api/save-trip', {
              method: 'POST',
              body: {
                trip: _objectSpread(_objectSpread({}, displayTrip), {}, {
                  status: 'wishlist'
                })
              }
            });
          case 2:
            r = _context2.v;
            setSaving(false);
            if (r.ok) {
              _context2.n = 3;
              break;
            }
            showToast(r.error, 'error');
            return _context2.a(2);
          case 3:
            setSavedId(r.data.trip.id);
            setCurrent(function (c) {
              return _objectSpread(_objectSpread({}, c), {}, {
                id: r.data.trip.id,
                status: 'wishlist'
              });
            });
            showToast('Saved to My Trips');
          case 4:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return function handleSave() {
      return _ref8.apply(this, arguments);
    };
  }();
  var handleShare = /*#__PURE__*/function () {
    var _ref9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3() {
      var textOut, _t2;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.p = _context3.n) {
          case 0:
            textOut = itineraryAsText(displayTrip);
            _context3.p = 1;
            if (!navigator.share) {
              _context3.n = 3;
              break;
            }
            _context3.n = 2;
            return navigator.share({
              title: "".concat(displayTrip.destination, " Trip"),
              text: textOut
            });
          case 2:
            return _context3.a(2);
          case 3:
            _context3.n = 4;
            return navigator.clipboard.writeText(textOut);
          case 4:
            showToast('Itinerary copied to clipboard');
            _context3.n = 7;
            break;
          case 5:
            _context3.p = 5;
            _t2 = _context3.v;
            if (!(_t2 && _t2.name === 'AbortError')) {
              _context3.n = 6;
              break;
            }
            return _context3.a(2);
          case 6:
            showToast("Couldn't copy the itinerary", 'error');
          case 7:
            return _context3.a(2);
        }
      }, _callee3, null, [[1, 5]]);
    }));
    return function handleShare() {
      return _ref9.apply(this, arguments);
    };
  }();
  var handleBooked = function handleBooked(bookedTrip) {
    if (bookedTrip !== null && bookedTrip !== void 0 && bookedTrip.id) setSavedId(bookedTrip.id);
    setCurrent(function (c) {
      return _objectSpread(_objectSpread({}, c), {}, {
        id: (bookedTrip === null || bookedTrip === void 0 ? void 0 : bookedTrip.id) || c.id,
        status: 'upcoming'
      });
    });
  };
  var dates = displayTrip.startDate ? "".concat(fmtDate(displayTrip.startDate), " \u2013 ").concat(fmtDate(displayTrip.endDate)) : 'Flexible';
  return /*#__PURE__*/React.createElement("div", {
    className: "v-main-flush",
    style: {
      flex: 1,
      overflowY: 'auto',
      background: C.cream
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "m-pad has-photo",
    style: {
      background: displayTrip.gradient,
      padding: '36px 52px 32px',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(PhotoLayer, {
    place: displayTrip.destination,
    photo: displayTrip.photo,
    width: 1600,
    credit: true,
    overlay: "linear-gradient(to bottom, rgba(7,48,79,0.55), rgba(7,48,79,0.78))"
  }), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 600 120",
    width: "600",
    height: "120",
    style: {
      position: 'absolute',
      right: 0,
      top: 0,
      opacity: 0.18,
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 30 90 C 120 20, 320 10, 480 60 S 560 100, 620 50",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "2",
    strokeDasharray: "4 10",
    strokeLinecap: "round"
  })), onBack && /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      background: 'rgba(255,255,255,0.18)',
      border: 0,
      borderRadius: 10,
      padding: '6px 14px',
      cursor: 'pointer',
      marginBottom: 20,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: C.fb,
      fontWeight: 600,
      fontSize: 13,
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-left",
    size: 14,
    color: "#fff"
  }), "Back"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 36,
      marginBottom: 6
    }
  }, displayTrip.flag), /*#__PURE__*/React.createElement("h1", {
    className: "m-h1",
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 40,
      color: '#fff',
      margin: '0 0 4px',
      letterSpacing: '-0.025em'
    }
  }, displayTrip.destination, " Trip"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: C.fb,
      fontSize: 15,
      color: 'rgba(255,255,255,0.72)',
      margin: 0
    }
  }, displayTrip.cities)), /*#__PURE__*/React.createElement("span", {
    style: {
      background: st.bg,
      color: st.color,
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 12,
      padding: '6px 14px',
      borderRadius: 99,
      letterSpacing: '0.06em',
      textTransform: 'uppercase',
      backdropFilter: 'blur(8px)',
      border: '1px solid rgba(255,255,255,0.2)',
      flexShrink: 0
    }
  }, st.label)), /*#__PURE__*/React.createElement("div", {
    className: "m-wrap",
    style: {
      display: 'flex',
      gap: 0,
      marginTop: 28,
      background: 'rgba(255,255,255,0.15)',
      borderRadius: 16,
      backdropFilter: 'blur(10px)',
      overflow: 'hidden'
    }
  }, [{
    icon: 'moon',
    label: 'Duration',
    val: "".concat(displayTrip.days, " day").concat(displayTrip.days === 1 ? '' : 's')
  }, {
    icon: 'banknote',
    label: 'Budget',
    val: displayTrip.budget
  }, {
    icon: 'calendar',
    label: 'Dates',
    val: dates
  }, {
    icon: 'users',
    label: 'Travelers',
    val: "".concat(displayTrip.travelers, " ").concat(displayTrip.travelers === 1 ? 'person' : 'people')
  }, {
    icon: 'compass',
    label: 'Style',
    val: displayTrip.travelStyle || '—'
  }].map(function (s, i, arr) {
    return /*#__PURE__*/React.createElement("div", {
      key: s.label,
      style: {
        flex: '1 1 140px',
        padding: '14px 18px',
        borderRight: i < arr.length - 1 ? '1px solid rgba(255,255,255,0.20)' : 'none'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        marginBottom: 3
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: s.icon,
      size: 13,
      color: "rgba(255,255,255,0.70)"
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: C.fb,
        fontSize: 11,
        color: 'rgba(255,255,255,0.60)'
      }
    }, s.label)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 14,
        color: '#fff'
      }
    }, s.val));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "m-pad",
    style: {
      padding: '32px 52px 60px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "m-wrap",
    style: {
      display: 'flex',
      gap: 10,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: handleSave,
    disabled: saved || saving,
    style: {
      padding: '10px 22px',
      borderRadius: 99,
      border: 0,
      cursor: saved || saving ? 'default' : 'pointer',
      background: saved ? 'rgba(47,165,106,0.12)' : saving ? 'rgba(239,159,39,0.55)' : C.amber,
      color: saved ? '#1e7a4d' : '#fff',
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 14,
      boxShadow: saved || saving ? 'none' : '0 6px 20px rgba(239,159,39,0.30)',
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      transition: 'all 220ms'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: saved ? 'check' : saving ? 'loader' : 'bookmark-plus',
    size: 15,
    color: saved ? '#1e7a4d' : '#fff'
  }), saved ? 'Saved to My Trips' : saving ? 'Saving…' : 'Save to wishlist'), !isSaved && onBack && /*#__PURE__*/React.createElement("button", {
    onClick: onBack,
    style: {
      padding: '10px 20px',
      borderRadius: 99,
      border: "1.5px solid ".concat(C.navy),
      background: 'transparent',
      color: C.navy,
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 14,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 15,
    color: C.navy
  }), "Modify with AI"), /*#__PURE__*/React.createElement("button", {
    onClick: handleShare,
    style: {
      padding: '10px 20px',
      borderRadius: 99,
      border: 0,
      background: C.sky,
      color: C.navy,
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 14,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "share-2",
    size: 15,
    color: C.navy
  }), "Share")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: '0.16em',
      textTransform: 'uppercase',
      color: C.ocean,
      marginBottom: 16
    }
  }, "DAY-BY-DAY ITINERARY"), (displayTrip.itinerary || []).map(function (day, i) {
    var _day$day;
    return /*#__PURE__*/React.createElement(DayCard, {
      key: (_day$day = day.day) !== null && _day$day !== void 0 ? _day$day : i,
      dayData: day,
      index: i
    });
  }), /*#__PURE__*/React.createElement(CostBreakdownCard, {
    breakdown: displayTrip.costBreakdown,
    summary: displayTrip.budgetSummary,
    transport: displayTrip.transport,
    onProceed: function onProceed() {
      return setShowBooking(true);
    }
  }), !displayTrip.costBreakdown && displayTrip.status !== 'upcoming' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement(VBtn, {
    variant: "amber",
    icon: "zap",
    onClick: function onClick() {
      return setShowBooking(true);
    }
  }, "Book it all"))), showBooking && /*#__PURE__*/React.createElement(BookingPage, {
    trip: displayTrip,
    savedId: savedId,
    onBooked: handleBooked,
    onClose: function onClose() {
      return setShowBooking(false);
    }
  }), toast);
}
Object.assign(window, {
  ItineraryView: ItineraryView,
  STATUS_CONFIG: STATUS_CONFIG
});
