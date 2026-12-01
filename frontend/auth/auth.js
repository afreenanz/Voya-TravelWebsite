// Generated from frontend/auth/auth.jsx by scripts/build_frontend.mjs (Babel 7.29.0). Do not edit.
"use strict";

function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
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
// auth/auth.jsx — Voya sign in / sign up / email link (compiled to auth.js by scripts/build_frontend.mjs)
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useRef = _React.useRef,
  useCallback = _React.useCallback;

/* ── Tiny icon set ─────────────────────────────────────────── */
var Icon = {
  mail: /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "22,6 12,13 2,6"
  })),
  person: /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "7",
    r: "4"
  })),
  arrow: /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "5",
    y1: "12",
    x2: "19",
    y2: "12"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "12 5 19 12 12 19"
  })),
  check: /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "20 6 9 17 4 12"
  })),
  pin: /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#EF9F27",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 22s-7-7.58-7-12a7 7 0 0 1 14 0c0 4.42-7 12-7 12z"
  })),
  mailLarge: /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--voya-ocean)",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
  }), /*#__PURE__*/React.createElement("polyline", {
    points: "22,6 12,13 2,6"
  })),
  alert: /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#EF9F27",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "8",
    x2: "12",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    y1: "16",
    x2: "12.01",
    y2: "16"
  })),
  checkLarge: /*#__PURE__*/React.createElement("svg", {
    width: "38",
    height: "38",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "#fff",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("polyline", {
    points: "20 6 9 17 4 12"
  })),
  lock: /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "11",
    width: "18",
    height: "11",
    rx: "2",
    ry: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 11V7a5 5 0 0 1 10 0v4"
  }))
};
var GoogleLogo = function GoogleLogo() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57C21.36 18.25 22.56 15.47 22.56 12.25z",
    fill: "#4285F4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
    fill: "#34A853"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",
    fill: "#FBBC05"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
    fill: "#EA4335"
  }));
};

/* ── Brand panel (left) ─────────────────────────────────────── */
function BrandPanel(_ref) {
  var theme = _ref.theme;
  var isDark = theme !== 'cream';
  var panelBg = {
    navy: '#0C447C',
    ocean: '#1E62AC',
    cream: '#F1EFE8'
  }[theme];
  var fg = isDark ? '#fff' : '#0C447C';
  var fgMuted = isDark ? 'rgba(255,255,255,0.58)' : 'rgba(12,68,124,0.58)';
  var cardBg = isDark ? 'rgba(255,255,255,0.09)' : '#fff';
  var cardBorder = isDark ? 'rgba(255,255,255,0.13)' : 'rgba(12,68,124,0.08)';
  var logoSrc = isDark ? '/shared/assets/voya-logo-dark.png' : '/shared/assets/voya-logo-light.png';
  var routeClr = isDark ? 'rgba(255,255,255,0.18)' : 'rgba(55,138,221,0.22)';
  var trips = [{
    city: 'Lisbon, Portugal',
    dates: 'May 14 – May 20 · 6 days',
    status: 'Booked',
    sc: '#2FA56A',
    sb: isDark ? 'rgba(47,165,106,0.2)' : 'rgba(47,165,106,0.12)'
  }, {
    city: 'Kyoto, Japan',
    dates: 'Jun 2 – Jun 8 · 7 days',
    status: 'Planning',
    sc: '#EF9F27',
    sb: isDark ? 'rgba(239,159,39,0.2)' : 'rgba(239,159,39,0.12)'
  }];
  var avatarColors = ['#6FAAEA', '#378ADD', '#EF9F27', '#2FA56A'];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: panelBg,
      padding: '44px 44px 44px 48px',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none'
    },
    viewBox: "0 0 480 900",
    fill: "none",
    preserveAspectRatio: "xMidYMid slice"
  }, /*#__PURE__*/React.createElement("path", {
    className: "route-path",
    d: "M 390 60 C 310 190, 110 240, 190 420 S 55 610, 145 760",
    stroke: routeClr,
    strokeWidth: "2",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("g", {
    transform: "translate(382,52) rotate(28)",
    style: {
      opacity: isDark ? 0.45 : 0.4
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M0-13 L4.5 0 L0 3.5 L-4.5 0 Z",
    fill: isDark ? '#fff' : '#378ADD'
  }), /*#__PURE__*/React.createElement("path", {
    d: "M-4.5 0 L-3 6.5 L0 3.5",
    fill: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(55,138,221,0.4)'
  })), /*#__PURE__*/React.createElement("g", {
    className: "pin-drop",
    transform: "translate(145,760)"
  }, /*#__PURE__*/React.createElement("circle", {
    r: "11",
    fill: "#EF9F27",
    opacity: "0.92"
  }), /*#__PURE__*/React.createElement("circle", {
    r: "4.5",
    fill: "rgba(255,255,255,0.9)"
  })), /*#__PURE__*/React.createElement("circle", {
    cx: "300",
    cy: "320",
    r: "4",
    fill: "rgba(239,159,39,0.35)"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "88",
    cy: "480",
    r: "3",
    fill: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(55,138,221,0.2)'
  })), /*#__PURE__*/React.createElement("div", {
    className: "brand-content",
    style: {
      marginBottom: 'auto',
      paddingBottom: 28
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "Voya",
    style: {
      height: 34,
      objectFit: 'contain',
      objectPosition: 'left'
    }
  })), /*#__PURE__*/React.createElement("div", {
    className: "brand-content",
    style: {
      marginBottom: 34
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 50,
      fontWeight: 700,
      color: fg,
      lineHeight: 1.0,
      letterSpacing: '-0.025em',
      margin: '0 0 14px'
    }
  }, "Travel more.", /*#__PURE__*/React.createElement("br", null), "Plan less."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-accent)',
      fontStyle: 'italic',
      fontSize: 17,
      color: fgMuted,
      lineHeight: 1.45,
      margin: 0,
      maxWidth: 290
    }
  }, "Your cute smart travel friend who already planned everything.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      marginBottom: 40
    }
  }, trips.map(function (trip, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: trip.city,
      className: "trip-card-".concat(i + 1),
      style: {
        background: cardBg,
        border: "1px solid ".concat(cardBorder),
        borderRadius: 'var(--radius-lg)',
        padding: '12px 15px',
        display: 'flex',
        alignItems: 'center',
        gap: 11,
        backdropFilter: isDark ? 'blur(10px)' : 'none',
        boxShadow: isDark ? 'none' : 'var(--shadow-sm)',
        transform: "translateX(".concat(i * -5, "px)")
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 34,
        height: 34,
        borderRadius: 'var(--radius-sm)',
        background: 'rgba(239,159,39,0.16)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
      }
    }, Icon.pin), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontFamily: 'var(--font-body)',
        fontWeight: 600,
        fontSize: 13.5,
        color: fg,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, trip.city), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '2px 0 0',
        fontFamily: 'var(--font-body)',
        fontSize: 12,
        color: fgMuted
      }
    }, trip.dates)), /*#__PURE__*/React.createElement("div", {
      style: {
        background: trip.sb,
        color: trip.sc,
        padding: '3px 9px',
        borderRadius: 'var(--radius-pill)',
        fontSize: 11,
        fontWeight: 700,
        fontFamily: 'var(--font-body)',
        flexShrink: 0
      }
    }, trip.status));
  })), /*#__PURE__*/React.createElement("div", {
    className: "brand-content",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex'
    }
  }, avatarColors.map(function (c, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        width: 26,
        height: 26,
        borderRadius: '50%',
        background: c,
        border: "2px solid ".concat(panelBg),
        marginLeft: i > 0 ? -7 : 0,
        flexShrink: 0
      }
    });
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: fgMuted
    }
  }, "Free to use \xB7 no card needed")));
}

/* ── Input field ────────────────────────────────────────────── */
function Field(_ref2) {
  var label = _ref2.label,
    _ref2$type = _ref2.type,
    type = _ref2$type === void 0 ? 'text' : _ref2$type,
    placeholder = _ref2.placeholder,
    value = _ref2.value,
    _onChange = _ref2.onChange,
    hint = _ref2.hint,
    leadIcon = _ref2.leadIcon;
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    focused = _useState2[0],
    setFocused = _useState2[1];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--fg-2)',
      letterSpacing: '-0.01em'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center'
    }
  }, leadIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 14,
      pointerEvents: 'none',
      color: focused ? 'var(--voya-ocean)' : 'var(--fg-muted)',
      transition: 'color 140ms',
      display: 'flex',
      alignItems: 'center'
    }
  }, leadIcon), /*#__PURE__*/React.createElement("input", {
    type: type,
    placeholder: placeholder,
    value: value,
    onChange: function onChange(e) {
      return _onChange(e.target.value);
    },
    onFocus: function onFocus() {
      return setFocused(true);
    },
    onBlur: function onBlur() {
      return setFocused(false);
    },
    style: {
      width: '100%',
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      padding: "13px 16px 13px ".concat(leadIcon ? '42px' : '16px'),
      borderRadius: 'var(--radius-md)',
      border: "1.5px solid ".concat(focused ? 'var(--voya-ocean)' : 'var(--border-default)'),
      background: '#fff',
      color: 'var(--fg-1)',
      outline: 'none',
      boxShadow: focused ? '0 0 0 4px rgba(55,138,221,0.11)' : 'var(--shadow-xs)',
      transition: 'border-color 140ms, box-shadow 140ms'
    }
  })), hint && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-body)',
      fontSize: 12,
      color: 'var(--fg-muted)',
      lineHeight: 1.45
    }
  }, hint));
}

/* ── Loading dots ──────────────────────────────────────────── */
function Dots() {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: 4,
      alignItems: 'center'
    }
  }, [0, 1, 2].map(function (i) {
    return /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        width: 6,
        height: 6,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.9)',
        display: 'inline-block',
        animation: "dotPulse 1.2s ease-in-out ".concat(i * 0.18, "s infinite")
      }
    });
  }));
}

/* ── OTP Input ──────────────────────────────────────────────── */
function OTPInput(_ref3) {
  var otp = _ref3.otp,
    setOtp = _ref3.setOtp,
    error = _ref3.error,
    shake = _ref3.shake,
    disabled = _ref3.disabled;
  var inputRefs = useRef([]);
  useEffect(function () {
    setTimeout(function () {
      var _inputRefs$current$;
      return (_inputRefs$current$ = inputRefs.current[0]) === null || _inputRefs$current$ === void 0 ? void 0 : _inputRefs$current$.focus();
    }, 80);
  }, []);

  /* Re-focus first box when cleared after error */
  useEffect(function () {
    if (otp.every(function (d) {
      return d === '';
    })) {
      setTimeout(function () {
        var _inputRefs$current$2;
        return (_inputRefs$current$2 = inputRefs.current[0]) === null || _inputRefs$current$2 === void 0 ? void 0 : _inputRefs$current$2.focus();
      }, 80);
    }
  }, [otp]);
  var handleChange = function handleChange(index, e) {
    var _inputRefs$current;
    var val = e.target.value.replace(/\D/g, '');
    if (!val) {
      var _next = _toConsumableArray(otp);
      _next[index] = '';
      setOtp(_next);
      return;
    }
    var next = _toConsumableArray(otp);
    next[index] = val[val.length - 1];
    setOtp(next);
    if (index < 5) (_inputRefs$current = inputRefs.current[index + 1]) === null || _inputRefs$current === void 0 || _inputRefs$current.focus();
  };
  var handleKeyDown = function handleKeyDown(index, e) {
    var _inputRefs$current3, _inputRefs$current4;
    if (e.key === 'Backspace') {
      if (otp[index]) {
        var next = _toConsumableArray(otp);
        next[index] = '';
        setOtp(next);
      } else if (index > 0) {
        var _inputRefs$current2;
        (_inputRefs$current2 = inputRefs.current[index - 1]) === null || _inputRefs$current2 === void 0 || _inputRefs$current2.focus();
        var _next2 = _toConsumableArray(otp);
        _next2[index - 1] = '';
        setOtp(_next2);
      }
    } else if (e.key === 'ArrowLeft' && index > 0) (_inputRefs$current3 = inputRefs.current[index - 1]) === null || _inputRefs$current3 === void 0 || _inputRefs$current3.focus();else if (e.key === 'ArrowRight' && index < 5) (_inputRefs$current4 = inputRefs.current[index + 1]) === null || _inputRefs$current4 === void 0 || _inputRefs$current4.focus();
  };
  var handlePaste = function handlePaste(e) {
    var _inputRefs$current$Ma;
    e.preventDefault();
    var pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    var next = ['', '', '', '', '', ''];
    for (var i = 0; i < pasted.length; i++) next[i] = pasted[i];
    setOtp(next);
    (_inputRefs$current$Ma = inputRefs.current[Math.min(pasted.length, 5)]) === null || _inputRefs$current$Ma === void 0 || _inputRefs$current$Ma.focus();
  };
  var allFilled = otp.every(function (d) {
    return d !== '';
  });
  var wrapperCls = "".concat(shake ? 'otp-shake' : '', " ").concat(allFilled && !error ? 'otp-complete' : '').trim();
  return /*#__PURE__*/React.createElement("div", {
    className: wrapperCls,
    style: {
      display: 'flex',
      gap: 10,
      justifyContent: 'center'
    }
  }, otp.map(function (digit, index) {
    return /*#__PURE__*/React.createElement("input", {
      key: index,
      ref: function ref(el) {
        return inputRefs.current[index] = el;
      },
      type: "text",
      inputMode: "numeric",
      pattern: "[0-9]*",
      maxLength: 1,
      value: digit,
      disabled: disabled,
      onChange: function onChange(e) {
        return handleChange(index, e);
      },
      onKeyDown: function onKeyDown(e) {
        return handleKeyDown(index, e);
      },
      onPaste: handlePaste,
      onFocus: function onFocus(e) {
        return e.target.select();
      },
      style: {
        width: 54,
        height: 62,
        textAlign: 'center',
        fontSize: 26,
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        borderRadius: 'var(--radius-md)',
        border: "2px solid ".concat(error ? '#ef4444' : digit ? 'var(--voya-ocean)' : 'var(--border-default)'),
        background: error ? '#fef2f2' : digit ? 'rgba(55,138,221,0.04)' : '#fff',
        color: error ? '#ef4444' : 'var(--voya-navy)',
        outline: 'none',
        transition: 'border-color 140ms, box-shadow 140ms, background 140ms',
        boxShadow: digit && !error ? '0 0 0 3px rgba(55,138,221,0.1)' : 'var(--shadow-xs)',
        cursor: disabled ? 'not-allowed' : 'text',
        opacity: disabled ? 0.65 : 1
      }
    });
  }));
}

/* ── Shared CTA button ─────────────────────────────────────── */
function CTAButton(_ref4) {
  var onClick = _ref4.onClick,
    _ref4$type = _ref4.type,
    type = _ref4$type === void 0 ? 'button' : _ref4$type,
    disabled = _ref4.disabled,
    loading = _ref4.loading,
    children = _ref4.children,
    _ref4$fullWidth = _ref4.fullWidth,
    fullWidth = _ref4$fullWidth === void 0 ? true : _ref4$fullWidth;
  var base = {
    width: fullWidth ? '100%' : 'auto',
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: 15,
    padding: '15px 28px',
    borderRadius: 'var(--radius-pill)',
    border: 'none',
    background: 'var(--voya-ocean)',
    color: '#fff',
    boxShadow: '0 6px 20px rgba(55,138,221,0.28)',
    cursor: disabled || loading ? loading ? 'wait' : 'not-allowed' : 'pointer',
    opacity: disabled && !loading ? 0.6 : 1,
    transition: 'all 220ms cubic-bezier(0.2,0.8,0.2,1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8
  };
  return /*#__PURE__*/React.createElement("button", {
    type: type,
    disabled: disabled || loading,
    style: base,
    onClick: onClick,
    onMouseEnter: function onMouseEnter(e) {
      if (!disabled && !loading) {
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 10px 28px rgba(55,138,221,0.36)';
      }
    },
    onMouseLeave: function onMouseLeave(e) {
      e.currentTarget.style.transform = '';
      e.currentTarget.style.boxShadow = '0 6px 20px rgba(55,138,221,0.28)';
    }
  }, loading ? /*#__PURE__*/React.createElement(Dots, null) : children);
}

/* ── Auth form ──────────────────────────────────────────────── */
function AuthForm(_ref5) {
  var mode = _ref5.mode,
    setMode = _ref5.setMode;
  var _useState3 = useState(''),
    _useState4 = _slicedToArray(_useState3, 2),
    name = _useState4[0],
    setName = _useState4[1];
  var _useState5 = useState(''),
    _useState6 = _slicedToArray(_useState5, 2),
    email = _useState6[0],
    setEmail = _useState6[1];
  var _useState7 = useState('entry'),
    _useState8 = _slicedToArray(_useState7, 2),
    step = _useState8[0],
    setStep = _useState8[1];
  var _useState9 = useState('login'),
    _useState0 = _slicedToArray(_useState9, 2),
    otpContext = _useState0[0],
    setOtpContext = _useState0[1];
  var _useState1 = useState(['', '', '', '', '', '']),
    _useState10 = _slicedToArray(_useState1, 2),
    otp = _useState10[0],
    setOtp = _useState10[1];
  var _useState11 = useState(''),
    _useState12 = _slicedToArray(_useState11, 2),
    otpError = _useState12[0],
    setOtpError = _useState12[1];
  var _useState13 = useState(false),
    _useState14 = _slicedToArray(_useState13, 2),
    otpShake = _useState14[0],
    setOtpShake = _useState14[1];
  var _useState15 = useState(false),
    _useState16 = _slicedToArray(_useState15, 2),
    loading = _useState16[0],
    setLoading = _useState16[1];
  var _useState17 = useState(30),
    _useState18 = _slicedToArray(_useState17, 2),
    resend = _useState18[0],
    setResend = _useState18[1];
  var _useState19 = useState(''),
    _useState20 = _slicedToArray(_useState19, 2),
    password = _useState20[0],
    setPassword = _useState20[1];
  var _useState21 = useState(''),
    _useState22 = _slicedToArray(_useState21, 2),
    confirmPwd = _useState22[0],
    setConfirmPwd = _useState22[1];
  var _useState23 = useState(false),
    _useState24 = _slicedToArray(_useState23, 2),
    useOtp = _useState24[0],
    setUseOtp = _useState24[1];
  var _useState25 = useState(function () {
      return new URLSearchParams(window.location.search).get('error') || '';
    }),
    _useState26 = _slicedToArray(_useState25, 2),
    pwdError = _useState26[0],
    setPwdError = _useState26[1];
  var cooldownRef = useRef(null);
  var isLogin = mode === 'login';

  /* Reset to entry when mode toggle changes */
  useEffect(function () {
    setStep('entry');
    setOtp(['', '', '', '', '', '']);
    setOtpError('');
    setLoading(false);
    setPassword('');
    setConfirmPwd('');
    setPwdError('');
    setUseOtp(false);
  }, [mode]);

  /* Resend countdown when entering OTP screen */
  useEffect(function () {
    if (step === 'otp') {
      setResend(30);
      clearInterval(cooldownRef.current);
      cooldownRef.current = setInterval(function () {
        setResend(function (prev) {
          if (prev <= 1) {
            clearInterval(cooldownRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return function () {
      return clearInterval(cooldownRef.current);
    };
  }, [step]);

  /* Auto-verify when all 6 digits are entered */
  useEffect(function () {
    if (step === 'otp' && otp.every(function (d) {
      return d !== '';
    }) && !loading) {
      doVerify(otp.join(''));
    }
  }, [otp]);
  var triggerShake = function triggerShake() {
    setOtpShake(true);
    setTimeout(function () {
      return setOtpShake(false);
    }, 500);
  };
  var validEmail = function validEmail(v) {
    return /^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/.test(v.trim());
  };
  var finishLogin = function finishLogin(data, context) {
    Voya.setSession(data.token, data.user);
    setOtpContext(context);
    setStep('success');
    setTimeout(function () {
      return window.location.replace(Voya.nextFromQuery());
    }, 1200);
  };

  /* Returns an error message, or '' on success */
  var doSendOTP = /*#__PURE__*/function () {
    var _ref6 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var r;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            _context.n = 1;
            return Voya.api('/api/send-otp', {
              method: 'POST',
              body: {
                email: email.trim()
              }
            });
          case 1:
            r = _context.v;
            return _context.a(2, r.ok ? '' : r.error);
        }
      }, _callee);
    }));
    return function doSendOTP() {
      return _ref6.apply(this, arguments);
    };
  }();
  var doVerify = /*#__PURE__*/function () {
    var _ref7 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(code) {
      var r;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (!(code.length < 6 || loading)) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            setLoading(true);
            setOtpError('');
            _context2.n = 2;
            return Voya.api('/api/verify-otp', {
              method: 'POST',
              body: {
                email: email.trim(),
                code: code
              }
            });
          case 2:
            r = _context2.v;
            setLoading(false);
            if (!r.ok) {
              _context2.n = 3;
              break;
            }
            finishLogin(r.data, otpContext);
            return _context2.a(2);
          case 3:
            setOtpError(r.error || 'Invalid or expired code. Please try again.');
            triggerShake();
            setTimeout(function () {
              return setOtp(['', '', '', '', '', '']);
            }, 350);
          case 4:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return function doVerify(_x) {
      return _ref7.apply(this, arguments);
    };
  }();

  /* Login: check email → route to OTP or no-account */
  var handleLoginContinue = /*#__PURE__*/function () {
    var _ref8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(e) {
      var r, sendError;
      return _regenerator().w(function (_context3) {
        while (1) switch (_context3.n) {
          case 0:
            e.preventDefault();
            if (validEmail(email)) {
              _context3.n = 1;
              break;
            }
            setPwdError('Please enter a valid email address.');
            return _context3.a(2);
          case 1:
            setLoading(true);
            setPwdError('');
            _context3.n = 2;
            return Voya.api('/api/check-email', {
              method: 'POST',
              body: {
                email: email.trim()
              }
            });
          case 2:
            r = _context3.v;
            if (r.ok) {
              _context3.n = 3;
              break;
            }
            setLoading(false);
            setPwdError(r.error);
            return _context3.a(2);
          case 3:
            if (r.data.exists) {
              _context3.n = 4;
              break;
            }
            setLoading(false);
            setStep('no-account');
            return _context3.a(2);
          case 4:
            Voya.rememberNext();
            _context3.n = 5;
            return doSendOTP();
          case 5:
            sendError = _context3.v;
            setLoading(false);
            if (!sendError) {
              _context3.n = 6;
              break;
            }
            setPwdError(sendError);
            return _context3.a(2);
          case 6:
            setOtpContext('login');
            setStep('otp');
          case 7:
            return _context3.a(2);
        }
      }, _callee3);
    }));
    return function handleLoginContinue(_x2) {
      return _ref8.apply(this, arguments);
    };
  }();

  /* Login: password-based */
  var handleLoginPassword = /*#__PURE__*/function () {
    var _ref9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(e) {
      var r;
      return _regenerator().w(function (_context4) {
        while (1) switch (_context4.n) {
          case 0:
            e.preventDefault();
            if (validEmail(email)) {
              _context4.n = 1;
              break;
            }
            setPwdError('Please enter a valid email address.');
            return _context4.a(2);
          case 1:
            if (password) {
              _context4.n = 2;
              break;
            }
            setPwdError('Please enter your password.');
            return _context4.a(2);
          case 2:
            setLoading(true);
            setPwdError('');
            _context4.n = 3;
            return Voya.api('/api/login-password', {
              method: 'POST',
              body: {
                email: email.trim(),
                password: password
              }
            });
          case 3:
            r = _context4.v;
            setLoading(false);
            if (r.ok) finishLogin(r.data, 'login');else setPwdError(r.error);
          case 4:
            return _context4.a(2);
        }
      }, _callee4);
    }));
    return function handleLoginPassword(_x3) {
      return _ref9.apply(this, arguments);
    };
  }();

  /* Signup: create account with password */
  var handleSignupSubmit = /*#__PURE__*/function () {
    var _ref0 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(e) {
      var r;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            e.preventDefault();
            if (name.trim()) {
              _context5.n = 1;
              break;
            }
            setPwdError('Please enter your name.');
            return _context5.a(2);
          case 1:
            if (validEmail(email)) {
              _context5.n = 2;
              break;
            }
            setPwdError('Please enter a valid email address.');
            return _context5.a(2);
          case 2:
            if (!(password.length < 8)) {
              _context5.n = 3;
              break;
            }
            setPwdError('Password must be at least 8 characters.');
            return _context5.a(2);
          case 3:
            if (!(password !== confirmPwd)) {
              _context5.n = 4;
              break;
            }
            setPwdError('Passwords do not match.');
            return _context5.a(2);
          case 4:
            setLoading(true);
            setPwdError('');
            _context5.n = 5;
            return Voya.api('/api/signup', {
              method: 'POST',
              body: {
                name: name.trim(),
                email: email.trim(),
                password: password
              }
            });
          case 5:
            r = _context5.v;
            setLoading(false);
            if (r.ok) finishLogin(r.data, 'signup');else setPwdError(r.error);
          case 6:
            return _context5.a(2);
        }
      }, _callee5);
    }));
    return function handleSignupSubmit(_x4) {
      return _ref0.apply(this, arguments);
    };
  }();

  /* OTP verify button */
  var handleVerifySubmit = function handleVerifySubmit(e) {
    e.preventDefault();
    doVerify(otp.join(''));
  };

  /* Resend code */
  var handleResend = /*#__PURE__*/function () {
    var _ref1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6() {
      var sendError;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.n) {
          case 0:
            if (!(resend > 0)) {
              _context6.n = 1;
              break;
            }
            return _context6.a(2);
          case 1:
            setOtp(['', '', '', '', '', '']);
            setOtpError('');
            _context6.n = 2;
            return doSendOTP();
          case 2:
            sendError = _context6.v;
            if (!sendError) {
              _context6.n = 3;
              break;
            }
            setOtpError(sendError);
            return _context6.a(2);
          case 3:
            setResend(30);
            clearInterval(cooldownRef.current);
            cooldownRef.current = setInterval(function () {
              setResend(function (prev) {
                if (prev <= 1) {
                  clearInterval(cooldownRef.current);
                  return 0;
                }
                return prev - 1;
              });
            }, 1000);
          case 4:
            return _context6.a(2);
        }
      }, _callee6);
    }));
    return function handleResend() {
      return _ref1.apply(this, arguments);
    };
  }();

  /* ── Success screen ──────────────────────────────────────── */
  if (step === 'success') {
    return /*#__PURE__*/React.createElement("div", {
      className: "screen-enter",
      style: {
        width: '100%',
        maxWidth: 420,
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "success-icon",
      style: {
        width: 84,
        height: 84,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, #2FA56A 0%, #1a8a53 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 28px',
        boxShadow: '0 14px 36px rgba(47,165,106,0.3)'
      }
    }, Icon.checkLarge), /*#__PURE__*/React.createElement("div", {
      className: "success-copy"
    }, /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: 32,
        fontWeight: 700,
        color: 'var(--voya-navy)',
        letterSpacing: '-0.022em',
        margin: '0 0 12px'
      }
    }, otpContext === 'signup' ? "You're all set!" : 'Welcome back!'), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 16,
        color: 'var(--fg-2)',
        margin: '0 0 36px',
        lineHeight: 1.55
      }
    }, otpContext === 'signup' ? "Your account is ready. Let's start planning." : 'Your next adventure awaits.'), /*#__PURE__*/React.createElement(CTAButton, {
      fullWidth: false,
      onClick: function onClick() {
        window.location.replace(Voya.nextFromQuery());
      }
    }, "Go to Dashboard \xA0", Icon.arrow)));
  }

  /* ── OTP screen ─────────────────────────────────────────── */
  if (step === 'otp') {
    var allFilled = otp.every(function (d) {
      return d !== '';
    });
    return /*#__PURE__*/React.createElement("div", {
      className: "screen-enter",
      style: {
        width: '100%',
        maxWidth: 420
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 60,
        height: 60,
        borderRadius: 'var(--radius-lg)',
        background: 'rgba(55,138,221,0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24
      }
    }, Icon.mailLarge), /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 32
      }
    }, /*#__PURE__*/React.createElement("h1", {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: 34,
        fontWeight: 700,
        color: 'var(--voya-navy)',
        lineHeight: 1.08,
        letterSpacing: '-0.022em',
        margin: '0 0 10px'
      }
    }, "Check your email"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 15,
        color: 'var(--fg-2)',
        margin: 0,
        lineHeight: 1.55
      }
    }, "We've sent a sign-in link to", ' ', /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--fg-1)',
        fontWeight: 600
      }
    }, email), ". Open it on this device to finish signing in.")), /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--voya-cream-100)',
        borderRadius: 'var(--radius-md)',
        padding: '14px 16px',
        fontFamily: 'var(--font-body)',
        fontSize: 13.5,
        color: 'var(--fg-2)',
        lineHeight: 1.55
      }
    }, "The link expires shortly and works once. Can't find it? Check your spam folder."), otpError && /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 13,
        color: '#ef4444',
        textAlign: 'center',
        margin: '14px 0 0',
        lineHeight: 1.45
      }
    }, otpError), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        marginTop: 22
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: handleResend,
      disabled: resend > 0,
      style: {
        background: 'none',
        border: 'none',
        padding: 0,
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        fontWeight: 500,
        color: resend > 0 ? 'var(--fg-muted)' : 'var(--fg-link)',
        cursor: resend > 0 ? 'default' : 'pointer',
        transition: 'color 140ms'
      }
    }, resend > 0 ? "Resend in ".concat(resend, "s") : 'Resend link'), /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--border-default)',
        fontSize: 18,
        lineHeight: 1
      }
    }, "\xB7"), /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        setStep('entry');
        setOtp(['', '', '', '', '', '']);
        setOtpError('');
      },
      style: {
        background: 'none',
        border: 'none',
        padding: 0,
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        fontWeight: 500,
        color: 'var(--fg-link)',
        cursor: 'pointer',
        transition: 'color 140ms'
      }
    }, "Change Email")));
  }

  /* ── No-account screen ──────────────────────────────────── */
  if (step === 'no-account') {
    return /*#__PURE__*/React.createElement("div", {
      className: "screen-enter",
      style: {
        width: '100%',
        maxWidth: 420
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return setStep('entry');
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        background: 'none',
        border: 'none',
        padding: '0 0 22px',
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        fontWeight: 500,
        color: 'var(--fg-2)',
        cursor: 'pointer',
        transition: 'color 140ms'
      },
      onMouseEnter: function onMouseEnter(e) {
        return e.currentTarget.style.color = 'var(--fg-1)';
      },
      onMouseLeave: function onMouseLeave(e) {
        return e.currentTarget.style.color = 'var(--fg-2)';
      }
    }, "\u2190 Back"), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 60,
        height: 60,
        borderRadius: 'var(--radius-lg)',
        background: 'rgba(239,159,39,0.12)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24
      }
    }, Icon.alert), /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: 28
      }
    }, /*#__PURE__*/React.createElement("h1", {
      style: {
        fontFamily: 'var(--font-display)',
        fontSize: 30,
        fontWeight: 700,
        color: 'var(--voya-navy)',
        lineHeight: 1.1,
        letterSpacing: '-0.022em',
        margin: '0 0 10px'
      }
    }, "No account found"), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 15,
        color: 'var(--fg-2)',
        margin: 0,
        lineHeight: 1.55
      }
    }, "We couldn't find an account for", ' ', /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--fg-1)',
        fontWeight: 600
      }
    }, email), ".", ' ', "Ready to start your journey?")), /*#__PURE__*/React.createElement(CTAButton, {
      onClick: function onClick() {
        return setMode('signup');
      }
    }, "Create Account \xA0", Icon.arrow), /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        color: 'var(--fg-muted)',
        textAlign: 'center',
        marginTop: 16,
        lineHeight: 1.5
      }
    }, "Have a different email?", ' ', /*#__PURE__*/React.createElement("button", {
      onClick: function onClick() {
        return setStep('entry');
      },
      style: {
        background: 'none',
        border: 'none',
        padding: 0,
        fontFamily: 'var(--font-body)',
        fontSize: 14,
        fontWeight: 600,
        color: 'var(--fg-link)',
        cursor: 'pointer'
      }
    }, "Try again")));
  }

  /* ── Entry screen (login / signup) ─────────────────────── */
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 420
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      padding: 4,
      background: 'var(--voya-cream-100)',
      borderRadius: 'var(--radius-pill)',
      gap: 2,
      marginBottom: 32
    }
  }, [['login', 'Log in'], ['signup', 'Sign up']].map(function (_ref10) {
    var _ref11 = _slicedToArray(_ref10, 2),
      m = _ref11[0],
      label = _ref11[1];
    return /*#__PURE__*/React.createElement("button", {
      key: m,
      onClick: function onClick() {
        return setMode(m);
      },
      style: {
        padding: '9px 22px',
        borderRadius: 'var(--radius-pill)',
        border: 'none',
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: 14,
        cursor: 'pointer',
        transition: 'all 220ms cubic-bezier(0.2,0.8,0.2,1)',
        background: mode === m ? '#fff' : 'transparent',
        color: mode === m ? 'var(--voya-navy)' : 'var(--fg-3)',
        boxShadow: mode === m ? 'var(--shadow-sm)' : 'none'
      }
    }, label);
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 34,
      fontWeight: 700,
      color: 'var(--voya-navy)',
      lineHeight: 1.08,
      letterSpacing: '-0.022em',
      margin: '0 0 8px'
    }
  }, isLogin ? 'Welcome back' : 'Create your account'), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      color: 'var(--fg-2)',
      margin: 0
    }
  }, isLogin ? useOtp ? 'Enter your email and we\'ll send you a sign-in link.' : 'Sign in with your email and password.' : 'Start planning your next adventure.')), /*#__PURE__*/React.createElement("form", {
    onSubmit: isLogin ? useOtp ? handleLoginContinue : handleLoginPassword : handleSignupSubmit,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, !isLogin && /*#__PURE__*/React.createElement(Field, {
    label: "Full name",
    placeholder: "Alex Torres",
    value: name,
    onChange: setName,
    leadIcon: Icon.person
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Email address",
    type: "email",
    placeholder: "you@example.com",
    value: email,
    onChange: setEmail,
    leadIcon: Icon.mail
  }), !useOtp && /*#__PURE__*/React.createElement(Field, {
    label: "Password",
    type: "password",
    placeholder: isLogin ? 'Enter your password' : 'Create a password (min. 8 characters)',
    value: password,
    onChange: function onChange(v) {
      setPassword(v);
      setPwdError('');
    },
    leadIcon: Icon.lock
  }), !isLogin && !useOtp && /*#__PURE__*/React.createElement(Field, {
    label: "Confirm password",
    type: "password",
    placeholder: "Re-enter your password",
    value: confirmPwd,
    onChange: function onChange(v) {
      setConfirmPwd(v);
      setPwdError('');
    },
    leadIcon: Icon.lock
  }), pwdError && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: '#ef4444',
      lineHeight: 1.45
    }
  }, pwdError), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(CTAButton, {
    type: "submit",
    loading: loading
  }, isLogin ? useOtp ? /*#__PURE__*/React.createElement(React.Fragment, null, "Continue \xA0", Icon.arrow) : /*#__PURE__*/React.createElement(React.Fragment, null, "Sign in \xA0", Icon.arrow) : /*#__PURE__*/React.createElement(React.Fragment, null, "Create Account \xA0", Icon.arrow)))), isLogin && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--fg-muted)',
      textAlign: 'center',
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setUseOtp(function (u) {
        return !u;
      });
      setPwdError('');
      setPassword('');
    },
    style: {
      background: 'none',
      border: 'none',
      padding: 0,
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--fg-link)',
      cursor: 'pointer'
    }
  }, useOtp ? 'Sign in with password instead' : 'Email me a sign-in link instead')), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      margin: '24px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: 'var(--border-soft)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--fg-muted)',
      whiteSpace: 'nowrap'
    }
  }, "or continue with"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 1,
      background: 'var(--border-soft)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: 12
    }
  }, [{
    label: 'Continue with Google',
    icon: /*#__PURE__*/React.createElement(GoogleLogo, null),
    onClick: function onClick() {
      Voya.rememberNext();
      window.location.href = '/auth/google';
    }
  }].map(function (_ref12) {
    var label = _ref12.label,
      icon = _ref12.icon,
      onClick = _ref12.onClick;
    return /*#__PURE__*/React.createElement("button", {
      key: label,
      onClick: onClick || undefined,
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 9,
        padding: '12px',
        borderRadius: 'var(--radius-pill)',
        border: '1.5px solid var(--border-default)',
        background: '#fff',
        fontFamily: 'var(--font-body)',
        fontWeight: 600,
        fontSize: 14,
        color: 'var(--fg-1)',
        cursor: 'pointer',
        boxShadow: 'var(--shadow-xs)',
        transition: 'all 140ms cubic-bezier(0.2,0.8,0.2,1)'
      },
      onMouseEnter: function onMouseEnter(e) {
        e.currentTarget.style.borderColor = 'var(--border-strong)';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
        e.currentTarget.style.transform = 'translateY(-1px)';
      },
      onMouseLeave: function onMouseLeave(e) {
        e.currentTarget.style.borderColor = 'var(--border-default)';
        e.currentTarget.style.boxShadow = 'var(--shadow-xs)';
        e.currentTarget.style.transform = '';
      }
    }, icon, label);
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--fg-muted)',
      textAlign: 'center',
      marginTop: 24,
      lineHeight: 1.6
    }
  }, isLogin ? /*#__PURE__*/React.createElement(React.Fragment, null, "Don't have an account?", ' ', /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setMode('signup');
    },
    style: {
      background: 'none',
      border: 'none',
      padding: 0,
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--fg-link)',
      cursor: 'pointer'
    }
  }, "Sign up free \u2192")) : /*#__PURE__*/React.createElement(React.Fragment, null, "Already have an account?", ' ', /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return setMode('login');
    },
    style: {
      background: 'none',
      border: 'none',
      padding: 0,
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--fg-link)',
      cursor: 'pointer'
    }
  }, "Log in \u2192"))));
}

/* ── Split layout ───────────────────────────────────────────── */
function SplitLayout(_ref13) {
  var panelTheme = _ref13.panelTheme,
    mode = _ref13.mode,
    setMode = _ref13.setMode;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      minHeight: '100vh',
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "brand-panel-side",
    style: {
      flex: '0 0 42%'
    }
  }, /*#__PURE__*/React.createElement(BrandPanel, {
    theme: panelTheme
  })), /*#__PURE__*/React.createElement("div", {
    className: "form-panel",
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '48px 64px',
      background: 'var(--bg-surface)',
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "mobile-logo",
    style: {
      display: 'none',
      alignItems: 'center',
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "/shared/assets/voya-logo-light.png",
    alt: "Voya",
    style: {
      height: 30
    }
  })), /*#__PURE__*/React.createElement(AuthForm, {
    mode: mode,
    setMode: setMode
  }), /*#__PURE__*/React.createElement("a", {
    href: "/",
    style: {
      marginTop: 32,
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--fg-muted)',
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: 4
    },
    onMouseEnter: function onMouseEnter(e) {
      return e.currentTarget.style.color = 'var(--fg-2)';
    },
    onMouseLeave: function onMouseLeave(e) {
      return e.currentTarget.style.color = 'var(--fg-muted)';
    }
  }, "\u2190 Back to Voya")));
}

/* ── Centered (modal) layout ────────────────────────────────── */
function CenteredLayout(_ref14) {
  var mode = _ref14.mode,
    setMode = _ref14.setMode;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      background: 'var(--bg-page)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '48px 24px',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none'
    },
    viewBox: "0 0 1440 900",
    fill: "none",
    preserveAspectRatio: "xMidYMid slice"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 80 120 C 380 280, 860 180, 1060 380 S 1260 560, 1380 480",
    stroke: "rgba(55,138,221,0.13)",
    strokeWidth: "2",
    strokeDasharray: "5 10",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 60 700 C 300 580, 640 720, 900 620 S 1140 780, 1360 700",
    stroke: "rgba(55,138,221,0.08)",
    strokeWidth: "2",
    strokeDasharray: "5 10",
    strokeLinecap: "round",
    fill: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "1060",
    cy: "380",
    r: "8",
    fill: "rgba(239,159,39,0.45)"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "1060",
    cy: "380",
    r: "3.5",
    fill: "rgba(239,159,39,0.8)"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "300",
    cy: "620",
    r: "5",
    fill: "rgba(55,138,221,0.2)"
  })), /*#__PURE__*/React.createElement("img", {
    src: "/shared/assets/voya-logo-light.png",
    alt: "Voya",
    style: {
      height: 34,
      marginBottom: 36,
      position: 'relative'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 'var(--radius-2xl)',
      padding: '48px',
      boxShadow: 'var(--shadow-lg)',
      width: '100%',
      maxWidth: 468,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(AuthForm, {
    mode: mode,
    setMode: setMode
  })), /*#__PURE__*/React.createElement("a", {
    href: "/",
    style: {
      marginTop: 28,
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      color: 'var(--fg-muted)',
      textDecoration: 'none'
    },
    onMouseEnter: function onMouseEnter(e) {
      return e.currentTarget.style.color = 'var(--fg-2)';
    },
    onMouseLeave: function onMouseLeave(e) {
      return e.currentTarget.style.color = 'var(--fg-muted)';
    }
  }, "\u2190 Back to Voya"));
}

/* ── App ────────────────────────────────────────────────────── */
var LAYOUT = {
  layout: 'split',
  panelTheme: 'navy'
};
function App() {
  var t = LAYOUT;
  var _useState27 = useState(function () {
      var p = new URLSearchParams(window.location.search);
      return p.get('mode') === 'signup' ? 'signup' : 'login';
    }),
    _useState28 = _slicedToArray(_useState27, 2),
    mode = _useState28[0],
    setMode = _useState28[1];
  return /*#__PURE__*/React.createElement(React.Fragment, null, t.layout === 'split' ? /*#__PURE__*/React.createElement(SplitLayout, {
    panelTheme: t.panelTheme,
    mode: mode,
    setMode: setMode
  }) : /*#__PURE__*/React.createElement(CenteredLayout, {
    mode: mode,
    setMode: setMode
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
