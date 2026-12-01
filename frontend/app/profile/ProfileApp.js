// Generated from frontend/app/profile/ProfileApp.jsx by scripts/build_frontend.mjs (Babel 7.29.0). Do not edit.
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
// profile/ProfileApp.jsx — Profile: who you are and where you've been.
// Editing lives in Settings (/app/settings); see profile/parts.jsx for the cards.

function ProfileApp() {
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
    Promise.all([Voya.api('/api/profile'), Voya.api('/api/get-trips')]).then(function (_ref) {
      var _ref2 = _slicedToArray(_ref, 2),
        p = _ref2[0],
        t = _ref2[1];
      if (p.ok) {
        setProfile(p.data.profile);
        Voya.setUserName(p.data.profile.full_name);
      } else setError(p.error);
      if (t.ok) setTrips(t.data.trips);
      setLoading(false);
    });
  }, []);
  useEffect(function () {
    if (window.lucide) window.lucide.createIcons();
  });
  var displayName = (profile === null || profile === void 0 ? void 0 : profile.full_name) || Voya.userName() || 'Traveler';
  var stats = computeStats(trips);
  return /*#__PURE__*/React.createElement("div", {
    className: "v-shell",
    style: {
      display: 'flex',
      height: '100vh',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(VSidebar, {
    active: "profile",
    name: displayName
  }), /*#__PURE__*/React.createElement("main", {
    className: "v-main",
    style: {
      flex: 1,
      overflowY: 'auto',
      padding: '36px 44px 60px',
      background: C.cream
    }
  }, loading ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '80px 0',
      fontFamily: C.fb,
      fontSize: 14,
      color: C.fg3
    }
  }, "Loading profile\u2026") : error ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '80px 0'
    }
  }, /*#__PURE__*/React.createElement(VNotice, null, error)) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ProfileHero, {
    profile: profile,
    onAvatarUpload: function onAvatarUpload(url) {
      setProfile(function (prev) {
        return _objectSpread(_objectSpread({}, prev), {}, {
          avatar_url: url
        });
      });
      showToast('Photo updated');
    },
    onError: function onError(msg) {
      return showToast(msg, 'error');
    }
  }), /*#__PURE__*/React.createElement(StatsStrip, {
    stats: stats
  }), /*#__PURE__*/React.createElement("div", {
    className: "m-stack",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 340px',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(TripsTaken, {
    trips: trips
  }), /*#__PURE__*/React.createElement(Achievements, {
    stats: stats
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(CountriesVisited, {
    trips: trips
  }))))), toast);
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(ProfileApp, null));
