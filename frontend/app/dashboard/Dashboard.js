// Generated from frontend/app/dashboard/Dashboard.jsx by scripts/build_frontend.mjs (Babel 7.29.0). Do not edit.
"use strict";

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
// dashboard/Dashboard.jsx — Voya post-login dashboard
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useRef = _React.useRef;

// ─── Hero ─────────────────────────────────────────────────────
function HeroSection(_ref) {
  var name = _ref.name,
    stats = _ref.stats;
  var h = new Date().getHours();
  var greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
  return /*#__PURE__*/React.createElement("div", {
    className: "m-stack",
    style: {
      background: "linear-gradient(135deg, #07304F 0%, ".concat(C.navy, " 52%, #1A6BB5 100%)"),
      borderRadius: 24,
      padding: '40px 44px 40px',
      marginBottom: 24,
      display: 'grid',
      gridTemplateColumns: '1fr 260px',
      gap: 24,
      alignItems: 'center',
      overflow: 'hidden',
      position: 'relative',
      minHeight: 215
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 14,
      fontWeight: 500,
      marginBottom: 6,
      color: 'rgba(241,239,232,0.60)'
    }
  }, greet, name ? ", ".concat(name.split(' ')[0]) : '', " \uD83D\uDC4B"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 38,
      letterSpacing: '-0.025em',
      lineHeight: 1.06,
      color: '#fff',
      margin: '0 0 10px'
    }
  }, "Ready for your", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: C.amber
    }
  }, "next adventure?")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: C.fb,
      fontSize: 15,
      lineHeight: 1.5,
      margin: '0 0 24px',
      color: 'rgba(241,239,232,0.65)'
    }
  }, "Plan a full day-by-day trip in under a minute."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(VBtn, {
    variant: "amber",
    size: "md",
    trailing: "arrow-right",
    onClick: function onClick() {
      return window.location.href = '/app/plan';
    }
  }, "Plan a new trip"), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return window.location.href = '/app/trips';
    },
    style: {
      background: 'none',
      border: 0,
      cursor: 'pointer',
      fontFamily: C.fb,
      fontWeight: 600,
      fontSize: 14,
      color: 'rgba(241,239,232,0.70)'
    }
  }, "View my trips \u2192"))), /*#__PURE__*/React.createElement("div", {
    className: "m-hide",
    style: {
      height: 170,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 260 170",
    width: "260",
    height: "170",
    style: {
      overflow: 'visible',
      opacity: 0.5
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 18 148 C 70 72, 155 55, 218 95 S 280 138, 308 112",
    fill: "none",
    stroke: "rgba(241,239,232,0.80)",
    strokeWidth: "2",
    strokeDasharray: "4 10",
    strokeLinecap: "round",
    style: {
      animation: 'dashFlow 3s linear infinite'
    }
  }), /*#__PURE__*/React.createElement("g", {
    transform: "translate(4,138) rotate(-28)"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M0 7L14 0v4l-7 2v8l2 2-4-1-2 1 2-2V9z",
    fill: "rgba(230,242,251,0.85)"
  })), /*#__PURE__*/React.createElement("g", {
    transform: "translate(296,103)"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 0C4.1 0 0 4 0 9c0 6.6 9 16 9 16s9-9.4 9-16C18 4 14 0 9 0Z",
    fill: C.amber
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "9",
    r: "3.2",
    fill: "rgba(230,242,251,0.95)"
  })))), /*#__PURE__*/React.createElement("div", {
    className: "m-static",
    style: {
      position: 'absolute',
      bottom: 24,
      right: 44,
      display: 'flex',
      gap: 28,
      zIndex: 2
    }
  }, [{
    v: stats ? stats.total : '–',
    l: 'Trips'
  }, {
    v: stats ? stats.upcoming : '–',
    l: 'Upcoming'
  }, {
    v: stats ? stats.destinations : '–',
    l: 'Destinations'
  }].map(function (s) {
    return /*#__PURE__*/React.createElement("div", {
      key: s.l,
      style: {
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 26,
        color: '#fff',
        lineHeight: 1
      }
    }, s.v), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fb,
        fontSize: 11,
        marginTop: 2,
        color: 'rgba(241,239,232,0.50)'
      }
    }, s.l));
  })));
}

// ─── AI Search ────────────────────────────────────────────────
function AISearch() {
  var _useState = useState(''),
    _useState2 = _slicedToArray(_useState, 2),
    q = _useState2[0],
    setQ = _useState2[1];
  // Free-text requests ("Thailand under ₹50,000") go to the AI agent card below.
  var go = function go(value) {
    var v = (value !== null && value !== void 0 ? value : q).trim();
    if (!v) return;
    setQ('');
    window.dispatchEvent(new CustomEvent('voya:ask', {
      detail: v
    }));
  };
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    focused = _useState4[0],
    setFocused = _useState4[1];
  var _useState5 = useState(0),
    _useState6 = _slicedToArray(_useState5, 2),
    pi = _useState6[0],
    setPi = _useState6[1];
  var pls = ['3 days in Goa', 'Thailand under ₹50,000', 'Bali honeymoon trip', 'Japan in December'];
  useEffect(function () {
    var t = setInterval(function () {
      return setPi(function (p) {
        return (p + 1) % pls.length;
      });
    }, 2800);
    return function () {
      return clearInterval(t);
    };
  }, []);
  return /*#__PURE__*/React.createElement(VCard, {
    padding: 0,
    radius: 20,
    style: {
      marginBottom: 24,
      border: "2px solid ".concat(focused ? C.ocean : 'transparent'),
      transition: 'border-color 200ms'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      padding: '16px 20px',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 14,
      flexShrink: 0,
      background: "linear-gradient(135deg, ".concat(C.amber, ", #F2B650)"),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 20,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 11,
      color: C.ocean,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      marginBottom: 4
    }
  }, "AI TRAVEL SEARCH"), /*#__PURE__*/React.createElement("input", {
    value: q,
    onChange: function onChange(e) {
      return setQ(e.target.value);
    },
    onFocus: function onFocus() {
      return setFocused(true);
    },
    onBlur: function onBlur() {
      return setFocused(false);
    },
    onKeyDown: function onKeyDown(e) {
      return e.key === 'Enter' && go();
    },
    placeholder: "Try: \"".concat(pls[pi], "\""),
    style: {
      width: '100%',
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: C.fb,
      fontSize: 15.5,
      color: C.ink
    }
  })), /*#__PURE__*/React.createElement(VBtn, {
    variant: "primary",
    size: "sm",
    icon: "search",
    onClick: function onClick() {
      return go();
    }
  }, "Search")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid ".concat(C.borderSoft),
      padding: '10px 20px 14px',
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3
    }
  }, "Try:"), pls.map(function (s) {
    return /*#__PURE__*/React.createElement(VChip, {
      key: s,
      tone: "sky",
      size: "sm",
      onClick: function onClick() {
        return go(s);
      }
    }, s);
  })), /*#__PURE__*/React.createElement(RecentSearches, null));
}

// ─── Quick Actions ────────────────────────────────────────────
function QuickActions() {
  var acts = [{
    icon: 'plane-takeoff',
    label: 'Plan new trip',
    sub: 'AI-powered itinerary',
    bg: C.ocean,
    href: '/app/plan'
  }, {
    icon: 'globe-2',
    label: 'Explore',
    sub: 'Discover destinations',
    bg: C.navy,
    href: '/app/explore'
  }, {
    icon: 'map',
    label: 'My trips',
    sub: 'View saved itineraries',
    bg: C.amber,
    href: '/app/trips'
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "m-stack",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 16,
      marginBottom: 28
    }
  }, acts.map(function (a, i) {
    return /*#__PURE__*/React.createElement(VCard, {
      key: i,
      padding: 20,
      radius: 18,
      onClick: function onClick() {
        window.location.href = a.href;
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 46,
        height: 46,
        borderRadius: 14,
        background: a.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 14
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: a.icon,
      size: 22,
      color: "#fff"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 15,
        color: C.navy,
        marginBottom: 3
      }
    }, a.label), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fb,
        fontSize: 12,
        color: C.fg3
      }
    }, a.sub));
  }));
}

// ─── Upcoming Trips ───────────────────────────────────────────
function UpcomingTrips(_ref2) {
  var trips = _ref2.trips,
    error = _ref2.error;
  var loading = trips === null && !error;
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var upcoming = (trips || []).filter(function (t) {
    return t.status === 'upcoming';
  }).map(function (t) {
    return {
      t: t,
      d: Voya.parseDate(t.startDate)
    };
  }).sort(function (a, b) {
    // Future trips first (soonest first), then undated / past ones.
    var af = a.d && a.d >= today,
      bf = b.d && b.d >= today;
    if (af !== bf) return af ? -1 : 1;
    return (a.d ? a.d.getTime() : Infinity) - (b.d ? b.d.getTime() : Infinity);
  });
  var trip = upcoming.length ? upcoming[0].t : null;
  var daysLeft = function daysLeft(dateStr) {
    var d = Voya.parseDate(dateStr);
    if (!d) return null;
    var diff = Math.ceil((d - today) / 86400000);
    return diff > 0 ? diff : 0;
  };
  var shortDate = function shortDate(v) {
    return fmtDate(v, {
      day: 'numeric',
      month: 'short'
    });
  };
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(VSectionHead, {
    eyebrow: "COMING UP",
    title: "Upcoming trips",
    action: {
      label: 'View all',
      fn: function fn() {
        window.location.href = '/app/trips';
      }
    }
  }), error ? /*#__PURE__*/React.createElement(VCard, {
    padding: 24,
    radius: 20
  }, /*#__PURE__*/React.createElement(VNotice, null, error)) : loading ? /*#__PURE__*/React.createElement(VCard, {
    padding: 24,
    radius: 20
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.fg3
    }
  }, "Loading\u2026")) : !trip ? /*#__PURE__*/React.createElement(VCard, {
    padding: 28,
    radius: 20,
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 48,
      height: 48,
      borderRadius: 14,
      background: 'rgba(55,138,221,0.10)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 14px'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plane",
    size: 22,
    color: C.ocean
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 17,
      color: C.navy,
      marginBottom: 6
    }
  }, "No upcoming trips"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.fg3,
      marginBottom: 16
    }
  }, "Plan your next adventure and book it to see it here."), /*#__PURE__*/React.createElement(VBtn, {
    variant: "amber",
    size: "sm",
    trailing: "arrow-right",
    onClick: function onClick() {
      window.location.href = '/app/plan';
    }
  }, "Plan a trip")) : /*#__PURE__*/React.createElement(VCard, {
    padding: 0,
    radius: 20,
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "m-col",
    style: {
      display: 'flex'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 160,
      flexShrink: 0,
      background: trip.gradient || "linear-gradient(160deg,#6FAAEA 0%,".concat(C.ocean, " 50%,#07304F 100%)"),
      borderRadius: '20px 0 0 20px',
      position: 'relative',
      minHeight: 148,
      overflow: 'hidden'
    },
    className: "has-photo"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 160 148",
    width: "160",
    height: "148",
    style: {
      position: 'absolute',
      inset: 0,
      opacity: 0.55
    }
  }, /*#__PURE__*/React.createElement("ellipse", {
    cx: "80",
    cy: "132",
    rx: "100",
    ry: "24",
    fill: "rgba(0,0,0,0.18)"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "45",
    y: "82",
    width: "70",
    height: "60",
    fill: "rgba(12,68,124,0.52)"
  }), /*#__PURE__*/React.createElement("polygon", {
    points: "40,82 80,54 120,82",
    fill: "rgba(12,68,124,0.60)"
  }), /*#__PURE__*/React.createElement("polygon", {
    points: "50,70 80,46 110,70",
    fill: "rgba(7,48,79,0.55)"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "68",
    y: "107",
    width: "24",
    height: "35",
    rx: "3",
    fill: "rgba(4,24,50,0.55)"
  })), /*#__PURE__*/React.createElement(PhotoLayer, {
    place: trip.destination,
    photo: trip.photo,
    width: 480
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 12,
      left: 12,
      background: 'rgba(0,0,0,0.22)',
      backdropFilter: 'blur(8px)',
      padding: '3px 9px',
      borderRadius: 99,
      fontFamily: C.fb,
      fontWeight: 600,
      fontSize: 11,
      color: '#fff'
    }
  }, trip.flag, " ", trip.destination)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '20px 22px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 22,
      color: C.navy,
      margin: '0 0 3px'
    }
  }, trip.destination), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.fg3
    }
  }, trip.cities)), /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'rgba(47,165,106,0.12)',
      color: '#1e7a4d',
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 11,
      padding: '5px 11px',
      borderRadius: 99,
      letterSpacing: '0.08em',
      textTransform: 'uppercase'
    }
  }, "Upcoming")), /*#__PURE__*/React.createElement("div", {
    className: "m-wrap",
    style: {
      display: 'flex',
      gap: 20,
      margin: '14px 0'
    }
  }, [{
    i: 'calendar',
    t: trip.startDate ? "".concat(shortDate(trip.startDate), " \u2013 ").concat(shortDate(trip.endDate)) : 'Dates not set'
  }, {
    i: 'moon',
    t: "".concat(trip.days, " days")
  }, {
    i: 'banknote',
    t: trip.budget
  }].map(function (m) {
    return /*#__PURE__*/React.createElement("div", {
      key: m.i,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: m.i,
      size: 14,
      color: C.fg3
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: C.fb,
        fontSize: 13,
        color: C.fg2
      }
    }, m.t));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, daysLeft(trip.startDate) !== null ? function () {
    var dl = daysLeft(trip.startDate);
    var pct = dl !== null ? Math.max(4, Math.min(96, 100 - dl / 90 * 100)) : 50;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        maxWidth: 210
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 5
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: C.fb,
        fontSize: 12,
        color: C.fg3
      }
    }, "Countdown"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: C.fb,
        fontSize: 12,
        fontWeight: 600,
        color: C.ocean
      }
    }, dl === 0 ? 'Today!' : "".concat(dl, " days away"))), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 6,
        background: C.sky,
        borderRadius: 99,
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: '100%',
        width: "".concat(pct, "%"),
        background: "linear-gradient(90deg,".concat(C.ocean, ",").concat(C.amber, ")"),
        borderRadius: 99
      }
    })));
  }() : /*#__PURE__*/React.createElement("div", null), /*#__PURE__*/React.createElement(VBtn, {
    variant: "outline",
    size: "sm",
    trailing: "arrow-right",
    style: {
      marginLeft: 20
    },
    onClick: function onClick() {
      window.location.href = "/app/trips?trip=".concat(encodeURIComponent(trip.id));
    }
  }, "Open"))))));
}

// ─── AI Assistant: see agent.jsx ─────────────────────────────

// ─── Recent Searches ──────────────────────────────────────────
function RecentSearches() {
  // Shown as a row inside the AI search card, right under the search box.
  var _useState7 = useState([]),
    _useState8 = _slicedToArray(_useState7, 2),
    searches = _useState8[0],
    setSearches = _useState8[1];
  var _useState9 = useState(''),
    _useState0 = _slicedToArray(_useState9, 2),
    error = _useState0[0],
    setError = _useState0[1];
  useEffect(function () {
    var load = function load() {
      return Voya.api('/api/searches').then(function (r) {
        if (r.ok) {
          setSearches(r.data.searches);
          setError('');
        } else setError(r.error);
      });
    };
    load();
    window.addEventListener('voya:searches-changed', load); // the AI agent planned a trip
    return function () {
      return window.removeEventListener('voya:searches-changed', load);
    };
  }, []);
  var handleClear = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var r;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return Voya.api('/api/searches', {
              method: 'DELETE'
            });
          case 1:
            r = _context.v;
            if (r.ok) setSearches([]);else setError(r.error);
          case 2:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function handleClear() {
      return _ref3.apply(this, arguments);
    };
  }();
  if (!error && searches.length === 0) return null;
  return /*#__PURE__*/React.createElement("div", {
    "data-testid": "recent-searches",
    style: {
      borderTop: "1px solid ".concat(C.borderSoft),
      padding: '10px 20px 14px',
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 12,
    color: C.fg3
  }), " Recent:"), error ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.danger
    }
  }, error) : searches.map(function (s) {
    return /*#__PURE__*/React.createElement(VChip, {
      key: s.id,
      tone: "ocean",
      size: "sm",
      icon: "search",
      onClick: function onClick() {
        window.location.href = "/app/plan?destination=".concat(encodeURIComponent(s.destination));
      }
    }, s.destination);
  }), !error && /*#__PURE__*/React.createElement("button", {
    onClick: handleClear,
    style: {
      border: 0,
      background: 'none',
      cursor: 'pointer',
      marginLeft: 'auto',
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3
    }
  }, "Clear"));
}

// Destinations with a ready-made itinerary (see /app/explore/samples.json).
var SAMPLE_FOR = {
  bali: 'bali-culture',
  thailand: 'thailand-beach',
  dubai: 'dubai-luxury',
  japan: 'japan-culture',
  maldives: 'maldives-luxury',
  switzerland: 'swiss-mountain'
};

// ─── Popular Destinations ─────────────────────────────────────
function PopularDestinations() {
  var dests = [{
    name: 'Bali',
    c: 'Indonesia',
    flag: '🇮🇩',
    best: 'Apr–Oct',
    g: "linear-gradient(160deg,#F6CD83 0%,".concat(C.amber, " 45%,#87520A 100%)")
  }, {
    name: 'Thailand',
    c: 'Thailand',
    flag: '🇹🇭',
    best: 'Nov–Mar',
    g: "linear-gradient(160deg,".concat(C.sky, " 0%,").concat(C.ocean, " 55%,").concat(C.navy, " 100%)")
  }, {
    name: 'Dubai',
    c: 'UAE',
    flag: '🇦🇪',
    best: 'Nov–Mar',
    g: 'linear-gradient(160deg,#FBE5BD 0%,#F2B650 45%,#87520A 100%)'
  }, {
    name: 'Japan',
    c: 'Japan',
    flag: '🇯🇵',
    best: 'Mar–May',
    g: 'linear-gradient(160deg,#FFD0DA 0%,#E8859C 50%,#0C447C 100%)'
  }, {
    name: 'Maldives',
    c: 'Maldives',
    flag: '🇲🇻',
    best: 'Nov–Apr',
    g: 'linear-gradient(160deg,#B0EEFF 0%,#378ADD 45%,#07304F 100%)'
  }, {
    name: 'Switzerland',
    c: 'Switzerland',
    flag: '🇨🇭',
    best: 'Jun–Sep',
    g: "linear-gradient(160deg,#9FC7F1 0%,#1E62AC 50%,".concat(C.navy, " 100%)")
  }];
  var artworks = {
    Bali: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("circle", {
      cx: "138",
      cy: "26",
      r: "20",
      fill: "rgba(255,255,255,0.18)"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 55 130 Q 60 90 70 68",
      stroke: "rgba(0,0,0,0.30)",
      strokeWidth: "6",
      fill: "none",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 70 68 C 50 52 30 56 18 48",
      stroke: "rgba(0,0,0,0.25)",
      strokeWidth: "3",
      fill: "none",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 70 68 C 72 44 84 35 88 24",
      stroke: "rgba(0,0,0,0.22)",
      strokeWidth: "3",
      fill: "none",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M 70 68 C 90 55 108 57 122 50",
      stroke: "rgba(0,0,0,0.22)",
      strokeWidth: "3",
      fill: "none",
      strokeLinecap: "round"
    })),
    Thailand: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "49",
      y: "72",
      width: "80",
      height: "56",
      fill: "rgba(7,48,79,0.50)"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "44,72 89,44 134,72",
      fill: "rgba(7,48,79,0.58)"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "54,62 89,38 124,62",
      fill: "rgba(4,30,56,0.52)"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "64,52 89,32 114,52",
      fill: "rgba(4,30,56,0.55)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "72",
      y: "97",
      width: "34",
      height: "31",
      rx: "2",
      fill: "rgba(2,18,36,0.50)"
    })),
    Dubai: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "18",
      y: "55",
      width: "24",
      height: "73",
      fill: "rgba(0,0,0,0.22)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "50",
      y: "40",
      width: "28",
      height: "88",
      fill: "rgba(0,0,0,0.26)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "87",
      y: "24",
      width: "20",
      height: "104",
      fill: "rgba(0,0,0,0.28)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "115",
      y: "48",
      width: "24",
      height: "80",
      fill: "rgba(0,0,0,0.24)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "147",
      y: "63",
      width: "18",
      height: "65",
      fill: "rgba(0,0,0,0.20)"
    })),
    Japan: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polygon", {
      points: "89,16 150,108 28,108",
      fill: "rgba(255,255,255,0.10)"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "78,68 89,20 100,68",
      fill: "rgba(255,255,255,0.18)"
    }), [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
      return /*#__PURE__*/React.createElement("circle", {
        key: i,
        cx: 14 + i * 22,
        cy: 96 + i % 2 * 6,
        r: "7",
        fill: "rgba(255,165,185,0.38)"
      });
    })),
    Maldives: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
      x: "54",
      y: "52",
      width: "70",
      height: "18",
      rx: "3",
      fill: "rgba(255,255,255,0.20)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "68",
      y: "65",
      width: "42",
      height: "48",
      rx: "2",
      fill: "rgba(255,255,255,0.16)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "44",
      y: "67",
      width: "12",
      height: "2",
      fill: "rgba(255,255,255,0.35)"
    }), /*#__PURE__*/React.createElement("rect", {
      x: "122",
      y: "67",
      width: "12",
      height: "2",
      fill: "rgba(255,255,255,0.35)"
    }), /*#__PURE__*/React.createElement("ellipse", {
      cx: "89",
      cy: "84",
      rx: "82",
      ry: "8",
      fill: "rgba(0,0,0,0.08)"
    })),
    Switzerland: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("polygon", {
      points: "50,130 89,28 128,130",
      fill: "rgba(255,255,255,0.12)"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "89,28 128,130 89,130",
      fill: "rgba(255,255,255,0.06)"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "10,130 46,58 80,130",
      fill: "rgba(255,255,255,0.09)"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "98,130 140,55 178,130",
      fill: "rgba(255,255,255,0.10)"
    }), /*#__PURE__*/React.createElement("polygon", {
      points: "68,62 89,28 110,62",
      fill: "rgba(255,255,255,0.30)"
    }))
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(VSectionHead, {
    eyebrow: "EXPLORE",
    title: "Popular destinations",
    action: {
      label: 'See all',
      fn: function fn() {
        window.location.href = '/app/explore';
      }
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "no-scrollbar",
    style: {
      display: 'flex',
      gap: 16,
      overflowX: 'auto',
      paddingBottom: 4
    }
  }, dests.map(function (d) {
    return /*#__PURE__*/React.createElement(VCard, {
      key: d.name,
      padding: 0,
      radius: 20,
      onClick: function onClick() {
        window.location.href = "/app/plan?sample=".concat(SAMPLE_FOR[d.name.toLowerCase()]);
      },
      style: {
        minWidth: 178,
        maxWidth: 178,
        overflow: 'hidden',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "has-photo",
      style: {
        height: 130,
        background: d.g,
        position: 'relative',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("svg", {
      viewBox: "0 0 178 130",
      width: "178",
      height: "130",
      style: {
        position: 'absolute',
        inset: 0
      }
    }, /*#__PURE__*/React.createElement("ellipse", {
      cx: "89",
      cy: "118",
      rx: "115",
      ry: "28",
      fill: "rgba(0,0,0,0.14)"
    }), artworks[d.name]), /*#__PURE__*/React.createElement(PhotoLayer, {
      place: d.name,
      width: 480
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 10,
        left: 10,
        background: 'rgba(0,0,0,0.22)',
        backdropFilter: 'blur(6px)',
        padding: '3px 9px',
        borderRadius: 99,
        fontFamily: C.fb,
        fontWeight: 600,
        fontSize: 11,
        color: '#fff'
      }
    }, d.flag, " ", d.c)), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '12px 14px 14px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 17,
        color: C.navy,
        marginBottom: 8
      }
    }, d.name), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "sparkles",
      size: 12,
      color: C.fg3
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: C.fb,
        fontSize: 12,
        color: C.fg2
      }
    }, "Plan this trip")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "sun",
      size: 12,
      color: C.fg3
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: C.fb,
        fontSize: 12,
        color: C.fg2
      }
    }, "Best: ", d.best)))));
  })));
}

// ─── Travel Inspiration ───────────────────────────────────────
function TravelInspiration() {
  var items = [{
    ey: 'SEASONAL',
    tag: '🌸 Seasonal',
    dest: 'Japan',
    title: 'Cherry blossom in Japan',
    desc: 'Blossoms usually peak late March to early April.',
    g: 'linear-gradient(160deg,#FFD0DA 0%,#E8859C 50%,#0C447C 100%)'
  }, {
    ey: 'NATURE',
    tag: '🏔 Nature',
    dest: 'Switzerland',
    title: 'Summer in Switzerland',
    desc: 'Hiking, lakes, crisp alpine air. June–August.',
    g: "linear-gradient(160deg,#9FC7F1 0%,#1E62AC 50%,".concat(C.navy, " 100%)")
  }, {
    ey: 'BUDGET IDEA',
    tag: '💰 Budget',
    dest: 'Thailand',
    title: 'Thailand under ₹50,000',
    desc: 'Set a ₹50,000 budget and let Voya plan around it.',
    g: "linear-gradient(160deg,".concat(C.sky, " 0%,").concat(C.ocean, " 55%,").concat(C.navy, " 100%)")
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(VSectionHead, {
    eyebrow: "INSPIRATION",
    title: "Ideas for your next trip",
    action: {
      label: 'See all',
      fn: function fn() {
        window.location.href = '/app/explore';
      }
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "m-stack",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 16
    }
  }, items.map(function (it) {
    return /*#__PURE__*/React.createElement(VCard, {
      key: it.title,
      padding: 0,
      radius: 20,
      onClick: function onClick() {
        window.location.href = "/app/plan?sample=".concat(SAMPLE_FOR[it.dest.toLowerCase()]);
      },
      style: {
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "has-photo",
      style: {
        height: 110,
        background: it.g,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'flex-end',
        padding: 12
      }
    }, /*#__PURE__*/React.createElement(PhotoLayer, {
      place: it.dest,
      width: 600
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        background: 'rgba(0,0,0,0.25)',
        backdropFilter: 'blur(8px)',
        padding: '3px 10px',
        borderRadius: 99,
        fontFamily: C.fb,
        fontWeight: 600,
        fontSize: 11,
        color: '#fff'
      }
    }, it.tag)), /*#__PURE__*/React.createElement("div", {
      style: {
        padding: '14px 16px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 11,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: C.ocean,
        marginBottom: 4
      }
    }, it.ey), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 15,
        color: C.navy,
        marginBottom: 4,
        lineHeight: 1.3
      }
    }, it.title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fb,
        fontSize: 12,
        color: C.fg3,
        lineHeight: 1.5
      }
    }, it.desc)));
  })));
}

// ─── Root Dashboard ───────────────────────────────────────────
function Dashboard() {
  var _useState1 = useState(null),
    _useState10 = _slicedToArray(_useState1, 2),
    trips = _useState10[0],
    setTrips = _useState10[1];
  var _useState11 = useState(''),
    _useState12 = _slicedToArray(_useState11, 2),
    tripsError = _useState12[0],
    setTripsError = _useState12[1];
  var _useState13 = useState(Voya.userName()),
    _useState14 = _slicedToArray(_useState13, 2),
    name = _useState14[0],
    setName = _useState14[1];
  useEffect(function () {
    Voya.api('/api/get-trips').then(function (r) {
      if (r.ok) setTrips(r.data.trips);else setTripsError(r.error);
    });
    Voya.api('/api/me').then(function (r) {
      if (r.ok && r.data.user.name) {
        setName(r.data.user.name);
        Voya.setUserName(r.data.user.name);
      }
    });
  }, []);
  useEffect(function () {
    var id = requestAnimationFrame(function () {
      if (window.lucide) window.lucide.createIcons();
    });
    return function () {
      return cancelAnimationFrame(id);
    };
  });
  var stats = trips ? {
    total: trips.length,
    upcoming: trips.filter(function (t) {
      return t.status === 'upcoming';
    }).length,
    destinations: new Set(trips.map(function (t) {
      return t.destination.trim().toLowerCase();
    })).size
  } : null;
  return /*#__PURE__*/React.createElement("div", {
    className: "v-shell",
    style: {
      display: 'flex',
      height: '100vh',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(VSidebar, {
    active: "home",
    name: name
  }), /*#__PURE__*/React.createElement("main", {
    className: "v-main",
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '32px 36px',
      background: C.cream
    }
  }, /*#__PURE__*/React.createElement(HeroSection, {
    name: name,
    stats: stats
  }), /*#__PURE__*/React.createElement(AISearch, null), /*#__PURE__*/React.createElement(QuickActions, null), /*#__PURE__*/React.createElement("div", {
    className: "m-stack",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 358px',
      gap: 28,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(UpcomingTrips, {
    trips: trips,
    error: tripsError
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(AIAssistant, null))), /*#__PURE__*/React.createElement(PopularDestinations, null), /*#__PURE__*/React.createElement(TravelInspiration, null)));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(Dashboard, null));
