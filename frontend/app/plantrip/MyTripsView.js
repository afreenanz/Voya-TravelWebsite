// Generated from frontend/app/plantrip/MyTripsView.jsx by scripts/build_frontend.mjs (Babel 7.29.0). Do not edit.
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// plantrip/MyTripsView.jsx
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect;
var STATUS_OPTIONS = [{
  key: 'planning',
  label: 'Planning'
}, {
  key: 'upcoming',
  label: 'Upcoming'
}, {
  key: 'completed',
  label: 'Completed'
}, {
  key: 'wishlist',
  label: 'Wishlist'
}];
function TripCard(_ref) {
  var trip = _ref.trip,
    _onClick = _ref.onClick,
    onDelete = _ref.onDelete,
    onStatusChange = _ref.onStatusChange;
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    hv = _useState2[0],
    setHv = _useState2[1];
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    deleting = _useState4[0],
    setDeleting = _useState4[1];
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    showStatuses = _useState6[0],
    setShowStatuses = _useState6[1];
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    updating = _useState8[0],
    setUpdating = _useState8[1];
  var st = STATUS_CONFIG[trip.status] || STATUS_CONFIG.planning;
  return /*#__PURE__*/React.createElement("div", {
    onClick: function onClick() {
      return _onClick(trip);
    },
    onMouseEnter: function onMouseEnter() {
      return setHv(true);
    },
    onMouseLeave: function onMouseLeave() {
      return setHv(false);
    },
    style: {
      background: '#fff',
      borderRadius: 20,
      overflow: 'hidden',
      cursor: 'pointer',
      boxShadow: hv ? '0 10px 28px rgba(12,68,124,0.13)' : '0 2px 10px rgba(12,68,124,0.07)',
      transform: hv ? 'translateY(-3px)' : 'none',
      transition: 'all 220ms cubic-bezier(0.2,0.8,0.2,1)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "has-photo",
    style: {
      height: 140,
      background: trip.gradient,
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(PhotoLayer, {
    place: trip.destination,
    photo: trip.photo,
    width: 640
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 12,
      left: 12,
      background: 'rgba(0,0,0,0.24)',
      backdropFilter: 'blur(8px)',
      padding: '4px 10px',
      borderRadius: 99,
      fontFamily: C.fb,
      fontWeight: 600,
      fontSize: 12,
      color: '#fff'
    }
  }, trip.flag, " ", trip.destination), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 12,
      right: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: function onClick(e) {
      e.stopPropagation();
      if (!updating) setShowStatuses(function (s) {
        return !s;
      });
    },
    style: {
      background: st.bg,
      color: st.color,
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 10,
      padding: '4px 10px',
      borderRadius: 99,
      backdropFilter: 'blur(8px)',
      letterSpacing: '0.07em',
      textTransform: 'uppercase',
      border: '1px solid rgba(255,255,255,0.25)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      opacity: updating ? 0.6 : 1
    }
  }, st.label, /*#__PURE__*/React.createElement(Icon, {
    name: "chevron-down",
    size: 10,
    color: st.color
  })), showStatuses && /*#__PURE__*/React.createElement("div", {
    onClick: function onClick(e) {
      return e.stopPropagation();
    },
    style: {
      position: 'absolute',
      top: 30,
      right: 0,
      zIndex: 50,
      background: '#fff',
      borderRadius: 12,
      boxShadow: '0 8px 24px rgba(12,68,124,0.16)',
      padding: '6px 0',
      minWidth: 130,
      border: "1px solid ".concat(C.borderSoft)
    }
  }, STATUS_OPTIONS.map(function (opt) {
    var cfg = STATUS_CONFIG[opt.key];
    var isActive = trip.status === opt.key;
    return /*#__PURE__*/React.createElement("div", {
      key: opt.key,
      onClick: /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
        return _regenerator().w(function (_context) {
          while (1) switch (_context.n) {
            case 0:
              if (!isActive) {
                _context.n = 1;
                break;
              }
              setShowStatuses(false);
              return _context.a(2);
            case 1:
              setShowStatuses(false);
              setUpdating(true);
              _context.n = 2;
              return onStatusChange(trip.id, opt.key);
            case 2:
              setUpdating(false);
            case 3:
              return _context.a(2);
          }
        }, _callee);
      })),
      style: {
        padding: '8px 14px',
        cursor: 'pointer',
        fontFamily: C.fd,
        fontWeight: isActive ? 700 : 600,
        fontSize: 12,
        color: isActive ? cfg.color : C.fg2,
        background: isActive ? cfg.bg : 'transparent',
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }
    }, isActive && /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 11,
      color: cfg.color
    }), opt.label);
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '16px 18px 18px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 20,
      color: C.navy,
      marginBottom: 3
    }
  }, trip.destination), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3,
      marginBottom: 12
    }
  }, trip.cities), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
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
  }, trip.startDate ? "".concat(fmtDate(trip.startDate), " \u2013 ").concat(fmtDate(trip.endDate)) : 'Dates not set')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "moon",
    size: 13,
    color: C.fg3
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.fg2
    }
  }, trip.days, " days")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "banknote",
    size: 13,
    color: C.fg3
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.fg2
    }
  }, trip.budget)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "users",
    size: 13,
    color: C.fg3
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.fg2
    }
  }, trip.travelers)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 14,
      paddingTop: 14,
      borderTop: "1px solid ".concat(C.borderSoft),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3
    }
  }, trip.travelStyle), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick(e) {
      e.stopPropagation();
      if (!deleting && window.confirm("Delete ".concat(trip.destination, " trip?"))) {
        setDeleting(true);
        onDelete(trip.id)["finally"](function () {
          return setDeleting(false);
        });
      }
    },
    style: {
      background: 'none',
      border: 0,
      padding: 4,
      cursor: deleting ? 'default' : 'pointer',
      opacity: deleting ? 0.4 : 0.55,
      display: 'flex',
      alignItems: 'center',
      transition: 'opacity 150ms'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "trash-2",
    size: 14,
    color: "#E2553D"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      color: C.ocean
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fd,
      fontWeight: 600,
      fontSize: 13
    }
  }, "View itinerary"), /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 13,
    color: C.ocean
  }))))));
}
function MyTripsView(_ref3) {
  var onSelectTrip = _ref3.onSelectTrip,
    openTripId = _ref3.openTripId,
    onNewTrip = _ref3.onNewTrip;
  var _useState9 = useState([]),
    _useState0 = _slicedToArray(_useState9, 2),
    trips = _useState0[0],
    setTrips = _useState0[1];
  var _useState1 = useState(true),
    _useState10 = _slicedToArray(_useState1, 2),
    loading = _useState10[0],
    setLoading = _useState10[1];
  var _useState11 = useState(null),
    _useState12 = _slicedToArray(_useState11, 2),
    error = _useState12[0],
    setError = _useState12[1];
  var _useState13 = useState('all'),
    _useState14 = _slicedToArray(_useState13, 2),
    filter = _useState14[0],
    setFilter = _useState14[1];
  var _useToast = useToast(),
    _useToast2 = _slicedToArray(_useToast, 2),
    toast = _useToast2[0],
    showToast = _useToast2[1];
  useEffect(function () {
    Voya.api('/api/get-trips').then(function (r) {
      if (!r.ok) {
        setError(r.error);
        setLoading(false);
        return;
      }
      setTrips(r.data.trips);
      setLoading(false);
      if (openTripId) {
        var t = r.data.trips.find(function (x) {
          return x.id === String(openTripId);
        });
        if (t) onSelectTrip(t);
      }
    });
  }, []);
  useEffect(function () {
    if (window.lucide) window.lucide.createIcons();
  });
  var counts = {
    upcoming: trips.filter(function (t) {
      return t.status === 'upcoming';
    }).length,
    planning: trips.filter(function (t) {
      return t.status === 'planning';
    }).length,
    completed: trips.filter(function (t) {
      return t.status === 'completed';
    }).length,
    wishlist: trips.filter(function (t) {
      return t.status === 'wishlist';
    }).length
  };
  var visibleTrips = filter === 'all' ? trips : trips.filter(function (t) {
    return t.status === filter;
  });
  var handleStatusChange = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(id, newStatus) {
      var r;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            _context2.n = 1;
            return Voya.api("/api/update-trip-status/".concat(id), {
              method: 'PATCH',
              body: {
                status: newStatus
              }
            });
          case 1:
            r = _context2.v;
            if (r.ok) setTrips(function (prev) {
              return prev.map(function (t) {
                return t.id === id ? _objectSpread(_objectSpread({}, t), {}, {
                  status: newStatus
                }) : t;
              });
            });else showToast(r.error, 'error');
          case 2:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return function handleStatusChange(_x, _x2) {
      return _ref4.apply(this, arguments);
    };
  }();
  var handleDelete = /*#__PURE__*/function () {
    var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(id) {
      var r;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            _context3.n = 1;
            return Voya.api("/api/delete-trip/".concat(id), {
              method: 'DELETE'
            });
          case 1:
            r = _context3.v;
            if (r.ok) {
              setTrips(function (prev) {
                return prev.filter(function (t) {
                  return t.id !== id;
                });
              });
              showToast('Trip deleted');
            } else showToast(r.error, 'error');
          case 2:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    return function handleDelete(_x3) {
      return _ref5.apply(this, arguments);
    };
  }();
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
  }, "YOUR ADVENTURES"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 34,
      color: C.navy,
      margin: 0,
      letterSpacing: '-0.02em'
    }
  }, "My Trips"), /*#__PURE__*/React.createElement("button", {
    onClick: onNewTrip,
    style: {
      padding: '10px 22px',
      borderRadius: 99,
      border: 0,
      background: C.amber,
      color: '#fff',
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 14,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      boxShadow: '0 6px 20px rgba(239,159,39,0.28)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 15,
    color: "#fff"
  }), "New trip"))), /*#__PURE__*/React.createElement("div", {
    className: "m-wrap",
    style: {
      display: 'flex',
      gap: 12,
      marginBottom: 32
    }
  }, [{
    key: 'all',
    label: 'All',
    val: trips.length,
    color: C.navy,
    activeBg: 'rgba(12,68,124,0.08)'
  }, {
    key: 'upcoming',
    label: 'Upcoming',
    val: counts.upcoming,
    color: '#1e7a4d',
    activeBg: 'rgba(47,165,106,0.10)'
  }, {
    key: 'wishlist',
    label: 'Saved',
    val: counts.wishlist,
    color: '#87520A',
    activeBg: 'rgba(239,159,39,0.10)'
  }, {
    key: 'completed',
    label: 'Completed',
    val: counts.completed,
    color: C.fg2,
    activeBg: 'rgba(44,44,42,0.07)'
  }].map(function (s) {
    var active = filter === s.key;
    return /*#__PURE__*/React.createElement("div", {
      key: s.key,
      onClick: function onClick() {
        return setFilter(s.key);
      },
      style: {
        flex: 1,
        padding: '14px 18px',
        background: active ? s.activeBg : '#fff',
        borderRadius: 16,
        cursor: 'pointer',
        boxShadow: active ? 'none' : '0 1px 6px rgba(12,68,124,0.06)',
        border: "1.5px solid ".concat(active ? s.color + '40' : 'transparent'),
        transition: 'all 180ms'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 28,
        color: s.color,
        lineHeight: 1
      }
    }, s.val), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fb,
        fontSize: 12,
        color: active ? s.color : C.fg3,
        marginTop: 4,
        fontWeight: active ? 600 : 400
      }
    }, s.label));
  })), loading ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '60px 0',
      fontFamily: C.fb,
      fontSize: 14,
      color: C.fg3
    }
  }, "Loading your trips\u2026") : error ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '60px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 14,
      color: '#E2553D'
    }
  }, error)) : visibleTrips.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '60px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 22,
      color: C.navy,
      marginBottom: 10
    }
  }, filter === 'all' ? 'No trips yet' : "No ".concat(filter === 'wishlist' ? 'saved' : filter, " trips")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 14,
      color: C.fg3
    }
  }, filter === 'wishlist' ? 'Save an itinerary to see it here.' : filter === 'upcoming' ? 'Use "Book it all" on an itinerary to see it here.' : 'Generate your first itinerary and save it to see it here.')) : /*#__PURE__*/React.createElement("div", {
    className: "m-stack",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 20
    }
  }, visibleTrips.map(function (trip) {
    return /*#__PURE__*/React.createElement(TripCard, {
      key: trip.id,
      trip: trip,
      onClick: onSelectTrip,
      onDelete: handleDelete,
      onStatusChange: handleStatusChange
    });
  })), toast);
}
Object.assign(window, {
  MyTripsView: MyTripsView
});
