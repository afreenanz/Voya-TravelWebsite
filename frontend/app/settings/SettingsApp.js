// Generated from frontend/app/settings/SettingsApp.jsx by scripts/build_frontend.mjs (Babel 7.29.0). Do not edit.
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// settings/SettingsApp.jsx — Settings: edit profile, travel preferences,
// recent activity and account. Uses the cards from profile/parts.jsx.
// ─── Account (Settings) ───────────────────────────────────────
function AccountCard(_ref) {
  var email = _ref.email;
  var items = [{
    icon: 'user-round',
    label: 'View profile',
    sub: email || 'Your travel profile',
    go: function go() {
      window.location.href = '/app/profile';
    }
  }, {
    icon: 'map',
    label: 'My trips',
    sub: 'Manage your saved itineraries',
    go: function go() {
      window.location.href = '/app/trips';
    }
  }, {
    icon: 'globe-2',
    label: 'Explore destinations',
    sub: 'Find your next trip',
    go: function go() {
      window.location.href = '/app/explore';
    }
  }, {
    icon: 'log-out',
    label: 'Sign out',
    sub: '',
    danger: true,
    go: function go() {
      return Voya.logout();
    }
  }];
  return /*#__PURE__*/React.createElement("div", {
    id: "account",
    style: {
      background: '#fff',
      borderRadius: 20,
      padding: '22px 24px',
      marginBottom: 20,
      boxShadow: '0 2px 8px rgba(12,68,124,0.06)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 10,
      background: 'rgba(44,44,42,0.06)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "settings",
    size: 16,
    color: C.fg2
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 16,
      color: C.navy
    }
  }, "Account")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2
    }
  }, items.map(function (item, i) {
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      onClick: item.go,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '11px 12px',
        borderRadius: 12,
        border: 0,
        background: 'transparent',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'background 120ms'
      },
      onMouseEnter: function onMouseEnter(e) {
        return e.currentTarget.style.background = C.sky;
      },
      onMouseLeave: function onMouseLeave(e) {
        return e.currentTarget.style.background = 'transparent';
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 34,
        height: 34,
        borderRadius: 10,
        flexShrink: 0,
        background: item.danger ? 'rgba(226,85,61,0.10)' : C.sky,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: item.icon,
      size: 16,
      color: item.danger ? '#E2553D' : C.fg2
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 13.5,
        color: item.danger ? '#E2553D' : C.navy
      }
    }, item.label), item.sub && /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fb,
        fontSize: 12,
        color: C.fg3,
        marginTop: 1
      }
    }, item.sub)), !item.danger && /*#__PURE__*/React.createElement(Icon, {
      name: "chevron-right",
      size: 15,
      color: C.fg3
    }));
  })));
}
var SETTINGS_SECTIONS = [{
  id: 'edit-profile',
  label: 'Edit profile',
  icon: 'user-round'
}, {
  id: 'travel-preferences',
  label: 'Travel preferences',
  icon: 'sparkles'
}, {
  id: 'recent-activity',
  label: 'Recent activity',
  icon: 'activity'
}, {
  id: 'account',
  label: 'Account',
  icon: 'settings'
}];
function SettingsApp() {
  var _useState = useState(null),
    _useState2 = _slicedToArray(_useState, 2),
    profile = _useState2[0],
    setProfile = _useState2[1];
  var _useState3 = useState([]),
    _useState4 = _slicedToArray(_useState3, 2),
    trips = _useState4[0],
    setTrips = _useState4[1];
  var _useState5 = useState(true),
    _useState6 = _slicedToArray(_useState5, 2),
    loading = _useState6[0],
    setLoading = _useState6[1];
  var _useState7 = useState(''),
    _useState8 = _slicedToArray(_useState7, 2),
    error = _useState8[0],
    setError = _useState8[1];
  var _useToast = useToast(),
    _useToast2 = _slicedToArray(_useToast, 2),
    toast = _useToast2[0],
    showToast = _useToast2[1];
  useEffect(function () {
    Promise.all([Voya.api('/api/profile'), Voya.api('/api/get-trips')]).then(function (_ref2) {
      var _ref3 = _slicedToArray(_ref2, 2),
        p = _ref3[0],
        t = _ref3[1];
      if (p.ok) {
        setProfile(p.data.profile);
        Voya.setUserName(p.data.profile.full_name);
      } else setError(p.error);
      if (t.ok) setTrips(t.data.trips);
      setLoading(false);
    });
  }, []);

  // /app/settings#travel-preferences → jump to that section once it has rendered.
  useEffect(function () {
    var id = window.location.hash.slice(1);
    if (!loading && id) setTimeout(function () {
      var _document$getElementB;
      return (_document$getElementB = document.getElementById(id)) === null || _document$getElementB === void 0 ? void 0 : _document$getElementB.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }, 300);
  }, [loading]);
  useEffect(function () {
    if (window.lucide) window.lucide.createIcons();
  });
  var go = function go(id) {
    var _document$getElementB2;
    history.replaceState(null, '', '#' + id);
    (_document$getElementB2 = document.getElementById(id)) === null || _document$getElementB2 === void 0 || _document$getElementB2.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "v-shell",
    style: {
      display: 'flex',
      height: '100vh',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(VSidebar, {
    active: "settings",
    name: profile === null || profile === void 0 ? void 0 : profile.full_name
  }), /*#__PURE__*/React.createElement("main", {
    className: "v-main",
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '36px 44px 60px',
      background: C.cream
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20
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
  }, "YOUR ACCOUNT"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 34,
      color: C.navy,
      margin: 0,
      letterSpacing: '-0.02em'
    }
  }, "Settings")), /*#__PURE__*/React.createElement("div", {
    "data-testid": "settings-nav",
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      marginBottom: 22
    }
  }, SETTINGS_SECTIONS.map(function (s) {
    return /*#__PURE__*/React.createElement(VChip, {
      key: s.id,
      tone: "sky",
      size: "md",
      icon: s.icon,
      onClick: function onClick() {
        return go(s.id);
      }
    }, s.label);
  })), loading ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '80px 0',
      fontFamily: C.fb,
      fontSize: 14,
      color: C.fg3
    }
  }, "Loading settings\u2026") : error ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '80px 0'
    }
  }, /*#__PURE__*/React.createElement(VNotice, null, error)) : /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 820
    }
  }, /*#__PURE__*/React.createElement(EditProfileCard, {
    profile: profile,
    onSaved: function onSaved(p) {
      setProfile(function (prev) {
        return _objectSpread(_objectSpread({}, prev), p);
      });
      showToast('Profile updated');
    }
  }), /*#__PURE__*/React.createElement(TravelPreferencesCard, {
    onToast: showToast
  }), /*#__PURE__*/React.createElement("div", {
    id: "recent-activity"
  }, /*#__PURE__*/React.createElement(RecentActivity, {
    trips: trips
  })), /*#__PURE__*/React.createElement(AccountCard, {
    email: profile === null || profile === void 0 ? void 0 : profile.email
  }))), toast);
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(SettingsApp, null));
