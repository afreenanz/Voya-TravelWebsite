// Generated from frontend/app/dashboard/components.jsx by scripts/build_frontend.mjs (Babel 7.29.0). Do not edit.
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
// dashboard/components.jsx — Voya shared primitives
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useRef = _React.useRef;
var C = {
  ocean: '#378ADD',
  navy: '#0C447C',
  amber: '#EF9F27',
  cream: '#F1EFE8',
  sky: '#E6F2FB',
  ink: '#2C2C2A',
  white: '#FFFFFF',
  fg2: '#4A4842',
  fg3: '#6E6B60',
  success: '#2FA56A',
  danger: '#E2553D',
  borderSoft: 'rgba(44,44,42,0.08)',
  borderDefault: 'rgba(44,44,42,0.14)',
  fd: "'Clash Grotesk','Plus Jakarta Sans',system-ui",
  fb: "'Plus Jakarta Sans',system-ui"
};
function Icon(_ref) {
  var name = _ref.name,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 20 : _ref$size,
    _ref$color = _ref.color,
    color = _ref$color === void 0 ? 'currentColor' : _ref$color,
    _ref$style = _ref.style,
    s = _ref$style === void 0 ? {} : _ref$style;
  var ref = useRef(null);
  useEffect(function () {
    if (window.lucide) window.lucide.createIcons();
  }, [name]);
  return /*#__PURE__*/React.createElement("i", {
    ref: ref,
    "data-lucide": name,
    style: _objectSpread({
      width: size,
      height: size,
      color: color,
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    }, s)
  });
}
function VBtn(_ref2) {
  var _ref2$variant = _ref2.variant,
    variant = _ref2$variant === void 0 ? 'primary' : _ref2$variant,
    _ref2$size = _ref2.size,
    size = _ref2$size === void 0 ? 'md' : _ref2$size,
    icon = _ref2.icon,
    trailing = _ref2.trailing,
    children = _ref2.children,
    onClick = _ref2.onClick,
    fullWidth = _ref2.fullWidth,
    _ref2$style = _ref2.style,
    extra = _ref2$style === void 0 ? {} : _ref2$style;
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    pressed = _useState2[0],
    setPressed = _useState2[1];
  var vars = {
    primary: {
      bg: C.ocean,
      color: '#fff',
      sh: '0 6px 20px rgba(55,138,221,0.28)'
    },
    amber: {
      bg: C.amber,
      color: '#fff',
      sh: '0 8px 24px rgba(239,159,39,0.30)'
    },
    navy: {
      bg: C.navy,
      color: C.cream,
      sh: '0 6px 18px rgba(12,68,124,0.28)'
    },
    outline: {
      bg: 'transparent',
      color: C.navy,
      sh: 'none',
      bd: "1.5px solid ".concat(C.navy)
    },
    ghost: {
      bg: 'transparent',
      color: C.navy,
      sh: 'none'
    },
    sky: {
      bg: C.sky,
      color: C.navy,
      sh: 'none'
    },
    white: {
      bg: '#fff',
      color: C.navy,
      sh: '0 4px 14px rgba(12,68,124,0.12)'
    }
  };
  var szs = {
    sm: {
      pad: '8px 16px',
      fs: 13
    },
    md: {
      pad: '11px 22px',
      fs: 15
    },
    lg: {
      pad: '14px 28px',
      fs: 17
    }
  };
  var v = vars[variant] || vars.primary;
  var sz = szs[size] || szs.md;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    onMouseDown: function onMouseDown() {
      return setPressed(true);
    },
    onMouseUp: function onMouseUp() {
      return setPressed(false);
    },
    onMouseLeave: function onMouseLeave() {
      return setPressed(false);
    },
    style: _objectSpread({
      fontFamily: C.fd,
      fontWeight: 700,
      letterSpacing: '-0.01em',
      border: v.bd || 'none',
      borderRadius: 999,
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 7,
      whiteSpace: 'nowrap',
      background: v.bg,
      color: v.color,
      boxShadow: v.sh,
      padding: sz.pad,
      fontSize: sz.fs,
      width: fullWidth ? '100%' : 'auto',
      transform: pressed ? 'scale(0.97)' : 'none',
      transition: 'transform 140ms cubic-bezier(0.2,0.8,0.2,1)'
    }, extra)
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: sz.fs + 1,
    color: v.color
  }), children, trailing && /*#__PURE__*/React.createElement(Icon, {
    name: trailing,
    size: sz.fs + 1,
    color: v.color
  }));
}
function VCard(_ref3) {
  var children = _ref3.children,
    _ref3$padding = _ref3.padding,
    padding = _ref3$padding === void 0 ? 20 : _ref3$padding,
    _ref3$radius = _ref3.radius,
    radius = _ref3$radius === void 0 ? 20 : _ref3$radius,
    _ref3$style = _ref3.style,
    extra = _ref3$style === void 0 ? {} : _ref3$style,
    onClick = _ref3.onClick;
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    hv = _useState4[0],
    setHv = _useState4[1];
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    onMouseEnter: function onMouseEnter() {
      return onClick && setHv(true);
    },
    onMouseLeave: function onMouseLeave() {
      return setHv(false);
    },
    style: _objectSpread({
      background: '#fff',
      borderRadius: radius,
      padding: padding,
      boxShadow: hv ? '0 8px 24px rgba(12,68,124,0.12)' : '0 2px 8px rgba(12,68,124,0.07)',
      cursor: onClick ? 'pointer' : 'default',
      transform: hv && onClick ? 'translateY(-2px)' : 'none',
      transition: 'transform 220ms cubic-bezier(0.2,0.8,0.2,1), box-shadow 220ms'
    }, extra)
  }, children);
}
function VChip(_ref4) {
  var children = _ref4.children,
    _ref4$tone = _ref4.tone,
    tone = _ref4$tone === void 0 ? 'ocean' : _ref4$tone,
    icon = _ref4.icon,
    _ref4$size = _ref4.size,
    size = _ref4$size === void 0 ? 'sm' : _ref4$size,
    onClick = _ref4.onClick,
    active = _ref4.active;
  var tones = {
    ocean: {
      bg: 'rgba(55,138,221,0.12)',
      color: '#144E8E'
    },
    amber: {
      bg: 'rgba(239,159,39,0.14)',
      color: '#87520A'
    },
    cream: {
      bg: 'rgba(44,44,42,0.08)',
      color: C.navy
    },
    sky: {
      bg: C.sky,
      color: C.navy
    },
    navy: {
      bg: C.navy,
      color: '#fff'
    }
  };
  var t = tones[tone] || tones.ocean;
  return /*#__PURE__*/React.createElement("button", {
    onClick: onClick,
    style: {
      border: 0,
      padding: size === 'sm' ? '5px 12px' : '7px 16px',
      borderRadius: 999,
      fontFamily: C.fb,
      fontWeight: 500,
      fontSize: size === 'sm' ? 12 : 14,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      flexShrink: 0,
      cursor: onClick ? 'pointer' : 'default',
      background: active ? C.navy : t.bg,
      color: active ? '#fff' : t.color,
      transition: 'background 140ms, color 140ms'
    }
  }, icon && /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 13,
    color: active ? '#fff' : t.color
  }), children);
}
function VAvatar(_ref5) {
  var _ref5$name = _ref5.name,
    name = _ref5$name === void 0 ? 'A' : _ref5$name,
    _ref5$size = _ref5.size,
    size = _ref5$size === void 0 ? 36 : _ref5$size;
  var ini = name.trim().split(/\s+/).map(function (s) {
    return s[0];
  }).slice(0, 2).join('').toUpperCase();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      background: C.amber,
      color: '#fff',
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: size * 0.38,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      userSelect: 'none'
    }
  }, ini);
}
function VSectionHead(_ref6) {
  var eyebrow = _ref6.eyebrow,
    title = _ref6.title,
    action = _ref6.action,
    _ref6$style = _ref6.style,
    extra = _ref6$style === void 0 ? {} : _ref6$style;
  return /*#__PURE__*/React.createElement("div", {
    style: _objectSpread({
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      marginBottom: 16
    }, extra)
  }, /*#__PURE__*/React.createElement("div", null, eyebrow && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: '0.18em',
      textTransform: 'uppercase',
      color: C.ocean,
      marginBottom: 4
    }
  }, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 22,
      color: C.navy,
      letterSpacing: '-0.01em'
    }
  }, title)), action && /*#__PURE__*/React.createElement("button", {
    onClick: action.fn,
    style: {
      background: 'none',
      border: 0,
      padding: 0,
      cursor: 'pointer',
      fontFamily: C.fb,
      fontWeight: 600,
      fontSize: 13,
      color: C.ocean
    }
  }, action.label, " \u2192"));
}

// ─── Shared app sidebar (same design on every app page) ──────
var NAV_ITEMS = [{
  id: 'home',
  icon: 'compass',
  label: 'Home',
  href: '/app'
}, {
  id: 'plan',
  icon: 'map-pin-plus',
  label: 'Plan a trip',
  href: '/app/plan'
}, {
  id: 'trips',
  icon: 'map',
  label: 'My Trips',
  href: '/app/trips'
}, {
  id: 'explore',
  icon: 'globe-2',
  label: 'Explore',
  href: '/app/explore'
}, {
  id: 'profile',
  icon: 'user-round',
  label: 'Profile',
  href: '/app/profile'
}, {
  id: 'settings',
  icon: 'settings',
  label: 'Settings',
  href: '/app/settings'
}];

// onNav(id) may handle a click in-page (return true) instead of navigating.
function VSidebar(_ref7) {
  var active = _ref7.active,
    onNav = _ref7.onNav,
    name = _ref7.name;
  var userName = name || Voya.userName() || 'Traveler';
  useEffect(function () {
    if (window.lucide) window.lucide.createIcons();
  });
  return /*#__PURE__*/React.createElement("aside", {
    className: "v-sidebar",
    style: {
      width: 245,
      flexShrink: 0,
      background: '#fff',
      height: '100vh',
      borderRight: "1px solid ".concat(C.borderSoft),
      display: 'flex',
      flexDirection: 'column',
      padding: '24px 16px',
      position: 'sticky',
      top: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "v-logo",
    style: {
      padding: '2px 6px 28px'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "/app",
    style: {
      display: 'block'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "/shared/assets/voya-logo-light.png",
    alt: "voya",
    style: {
      height: 28,
      objectFit: 'contain',
      objectPosition: 'left',
      cursor: 'pointer'
    }
  }))), /*#__PURE__*/React.createElement("nav", {
    className: "v-nav",
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, NAV_ITEMS.map(function (item) {
    var on = active === item.id;
    return /*#__PURE__*/React.createElement("button", {
      key: item.id,
      title: item.label,
      onClick: function onClick() {
        if (onNav && onNav(item.id)) return;
        window.location.href = item.href;
      },
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 12px',
        borderRadius: 12,
        border: 0,
        textAlign: 'left',
        cursor: 'pointer',
        background: on ? 'rgba(55,138,221,0.12)' : 'transparent',
        color: on ? C.ocean : C.fg3,
        fontFamily: C.fb,
        fontWeight: on ? 600 : 500,
        fontSize: 14.5,
        transition: 'background 140ms, color 140ms'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: item.icon,
      size: 19,
      color: on ? C.ocean : C.fg3
    }), /*#__PURE__*/React.createElement("span", {
      className: "v-nav-label",
      style: {
        flex: 1
      }
    }, item.label));
  })), /*#__PURE__*/React.createElement("div", {
    className: "v-divider",
    style: {
      height: 1,
      background: C.borderSoft,
      margin: '12px 0 14px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "v-user",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: 12,
      background: C.sky,
      borderRadius: 14
    }
  }, /*#__PURE__*/React.createElement(VAvatar, {
    name: userName,
    size: 36
  }), /*#__PURE__*/React.createElement("div", {
    className: "v-user-text",
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 13.5,
      color: C.navy,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, userName), /*#__PURE__*/React.createElement("a", {
    href: "/app/profile",
    style: {
      fontFamily: C.fb,
      fontSize: 11,
      color: C.ocean,
      fontWeight: 600,
      textDecoration: 'none'
    }
  }, "View profile")), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return Voya.logout();
    },
    title: "Log out",
    "aria-label": "Log out",
    style: {
      width: 28,
      height: 28,
      borderRadius: 8,
      border: 0,
      background: 'transparent',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "log-out",
    size: 15,
    color: C.fg3
  }))));
}

// Small inline error/notice line used under forms and in cards.
function VNotice(_ref8) {
  var children = _ref8.children,
    _ref8$tone = _ref8.tone,
    tone = _ref8$tone === void 0 ? 'error' : _ref8$tone,
    _ref8$style = _ref8.style,
    extra = _ref8$style === void 0 ? {} : _ref8$style;
  if (!children) return null;
  var color = tone === 'error' ? C.danger : tone === 'success' ? '#1e7a4d' : C.fg3;
  return /*#__PURE__*/React.createElement("div", {
    role: tone === 'error' ? 'alert' : 'status',
    style: _objectSpread({
      fontFamily: C.fb,
      fontSize: 13,
      color: color,
      lineHeight: 1.45
    }, extra)
  }, children);
}

// Bottom-centre toast. Usage: const [toast, showToast] = useToast(); … {toast}
function useToast() {
  var _useState5 = useState(null),
    _useState6 = _slicedToArray(_useState5, 2),
    msg = _useState6[0],
    setMsg = _useState6[1];
  var timer = useRef(null);
  var show = function show(text) {
    var tone = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'success';
    clearTimeout(timer.current);
    setMsg({
      text: text,
      tone: tone
    });
    timer.current = setTimeout(function () {
      return setMsg(null);
    }, 3200);
  };
  useEffect(function () {
    return function () {
      return clearTimeout(timer.current);
    };
  }, []);
  var node = msg ? /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      position: 'fixed',
      left: '50%',
      bottom: 28,
      transform: 'translateX(-50%)',
      zIndex: 2000,
      background: msg.tone === 'error' ? C.danger : C.navy,
      color: '#fff',
      padding: '12px 20px',
      borderRadius: 99,
      boxShadow: '0 12px 32px rgba(7,24,50,0.28)',
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 14,
      maxWidth: 'calc(100vw - 32px)',
      textAlign: 'center'
    }
  }, msg.text) : null;
  return [node, show];
}
var fmtDate = function fmtDate(v, opts) {
  return Voya.formatDate(v, opts);
};
Object.assign(window, {
  C: C,
  Icon: Icon,
  VBtn: VBtn,
  VCard: VCard,
  VChip: VChip,
  VAvatar: VAvatar,
  VSectionHead: VSectionHead,
  VSidebar: VSidebar,
  VNotice: VNotice,
  useToast: useToast,
  fmtDate: fmtDate
});

// ─── Real destination photos ──────────────────────────────────
// Fixed destinations use hand-checked Wikimedia Commons photos (mostly the
// Wikivoyage banners). Any other place: the trip's saved photo, else /api/photo
// (server-cached). The photo fades in over the existing gradient, so a missing
// or slow photo never leaves an empty box.
var PLACE_PHOTO_FILES = {
  thailand: 'Railay Beach banner.jpg',
  bali: 'Bali banner Rice terraces.jpg',
  maldives: 'Maldives banner Small island shoreline with beach.jpg',
  japan: 'Mt. Fuji banner.jpg',
  switzerland: 'Sörenberg banner.jpg',
  dubai: 'Dubai banner 2.jpg',
  morocco: 'Aït Arbi (Maroc) banner Vallée des Gorges du Dadès.jpg',
  vietnam: 'Ha Long bay (Vietnam) banner Islands in the bay.png',
  singapore: 'Supertree Grove, Gardens by the Bay, Singapore - 20120704 (banner).jpg',
  paris: 'Paris banner.jpg',
  kenya: 'Masai Mara banner.jpg',
  seychelles: 'La Digue asv2024-10 img15 Union Estate.jpg',
  lisbon: 'Lisboa banner.jpg',
  portugal: 'Lisboa banner.jpg',
  kyoto: 'Kyoto banner Fushimi Inari Torii.png',
  'mexico city': 'Atardecer En Bellas Artes Vertical (128312121).jpeg',
  mexico: 'Atardecer En Bellas Artes Vertical (128312121).jpeg',
  'reykjavík': 'Reykjavik Wikivoyage banner.jpg',
  reykjavik: 'Reykjavik Wikivoyage banner.jpg',
  iceland: 'Reykjavik Wikivoyage banner.jpg'
};
function commonsUrl(file, width) {
  return "https://commons.wikimedia.org/wiki/Special:FilePath/".concat(encodeURIComponent(file.replace(/ /g, '_')), "?width=").concat(width);
}
function curatedFile(place) {
  var key = (place || '').trim().toLowerCase();
  return PLACE_PHOTO_FILES[key] || PLACE_PHOTO_FILES[key.split(',')[0].trim()] || null;
}
function curatedPhotoUrl(place) {
  var width = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 800;
  var key = (place || '').trim().toLowerCase();
  var file = PLACE_PHOTO_FILES[key] || PLACE_PHOTO_FILES[key.split(',')[0].trim()];
  return file ? commonsUrl(file, width) : null;
}
var _photoLookups = {}; // place → Promise<url|null>, shared by every card on the page

function usePlacePhoto(place, photo) {
  var width = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 800;
  var fixed = photo && photo.url || curatedPhotoUrl(place, width);
  var _useState7 = useState(fixed),
    _useState8 = _slicedToArray(_useState7, 2),
    url = _useState8[0],
    setUrl = _useState8[1];
  useEffect(function () {
    if (fixed || !place) {
      setUrl(fixed);
      return;
    }
    var live = true;
    var key = place.trim().toLowerCase();
    _photoLookups[key] = _photoLookups[key] || Voya.api("/api/photo?place=".concat(encodeURIComponent(place))).then(function (r) {
      return r.ok && r.data.photo ? r.data.photo.url : null;
    });
    _photoLookups[key].then(function (u) {
      if (live) setUrl(u);
    });
    return function () {
      live = false;
    };
  }, [place, fixed]);
  return url;
}

// Absolutely-positioned photo for a card or banner (parent needs position: relative).
function PhotoLayer(_ref9) {
  var place = _ref9.place,
    photo = _ref9.photo,
    _ref9$width = _ref9.width,
    width = _ref9$width === void 0 ? 800 : _ref9$width,
    _ref9$credit = _ref9.credit,
    credit = _ref9$credit === void 0 ? false : _ref9$credit,
    _ref9$overlay = _ref9.overlay,
    overlay = _ref9$overlay === void 0 ? 'linear-gradient(to bottom, rgba(0,0,0,0.05) 40%, rgba(7,48,79,0.45))' : _ref9$overlay;
  var url = usePlacePhoto(place, photo, width);
  var _useState9 = useState(false),
    _useState0 = _slicedToArray(_useState9, 2),
    loaded = _useState0[0],
    setLoaded = _useState0[1];
  var _useState1 = useState(false),
    _useState10 = _slicedToArray(_useState1, 2),
    failed = _useState10[0],
    setFailed = _useState10[1];
  if (!url || failed) return null;
  return /*#__PURE__*/React.createElement("div", {
    "data-testid": "place-photo",
    style: {
      position: 'absolute',
      inset: 0,
      opacity: loaded ? 1 : 0,
      transition: 'opacity 400ms'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: url,
    alt: place || '',
    loading: "lazy",
    onLoad: function onLoad() {
      return setLoaded(true);
    },
    onError: function onError() {
      return setFailed(true);
    },
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }), overlay && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: overlay
    }
  }), credit && function () {
    // Wikimedia licences require attribution
    var file = curatedFile(place);
    var href = photo && photo.credit_url || (file ? "https://commons.wikimedia.org/wiki/File:".concat(encodeURIComponent(file.replace(/ /g, '_'))) : 'https://commons.wikimedia.org/');
    return /*#__PURE__*/React.createElement("a", {
      href: href,
      target: "_blank",
      rel: "noopener noreferrer",
      style: {
        position: 'absolute',
        right: 10,
        bottom: 8,
        zIndex: 2,
        fontFamily: C.fb,
        fontSize: 10.5,
        color: 'rgba(255,255,255,0.75)',
        textDecoration: 'none'
      }
    }, "Photo: Wikimedia Commons");
  }());
}
