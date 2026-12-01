// Generated from frontend/app/profile/parts.jsx by scripts/build_frontend.mjs (Babel 7.29.0). Do not edit.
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
// profile/parts.jsx — building blocks shared by the Profile and Settings pages
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useRef = _React.useRef;

// ─── Hero Card ────────────────────────────────────────────────
function ProfileHero(_ref) {
  var profile = _ref.profile,
    onAvatarUpload = _ref.onAvatarUpload,
    onError = _ref.onError;
  var name = (profile === null || profile === void 0 ? void 0 : profile.full_name) || Voya.userName() || 'Traveler';
  var email = (profile === null || profile === void 0 ? void 0 : profile.email) || '';
  var initials = name.trim().split(/\s+/).map(function (w) {
    return w[0];
  }).slice(0, 2).join('').toUpperCase() || '?';
  var bio = (profile === null || profile === void 0 ? void 0 : profile.bio) || '';
  var avatarUrl = (profile === null || profile === void 0 ? void 0 : profile.avatar_url) || '';
  var fileRef = useRef(null);
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    uploading = _useState2[0],
    setUploading = _useState2[1];
  var _useState3 = useState(false),
    _useState4 = _slicedToArray(_useState3, 2),
    hoverAvatar = _useState4[0],
    setHoverAvatar = _useState4[1];
  var handleFileChange = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(e) {
      var file, formData, r;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            file = e.target.files[0];
            e.target.value = '';
            if (file) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            if (!(file.size > 2 * 1024 * 1024)) {
              _context.n = 2;
              break;
            }
            onError('Avatar must be 2 MB or smaller.');
            return _context.a(2);
          case 2:
            setUploading(true);
            formData = new FormData();
            formData.append('avatar', file);
            _context.n = 3;
            return Voya.api('/api/upload-avatar', {
              method: 'POST',
              form: formData
            });
          case 3:
            r = _context.v;
            setUploading(false);
            if (r.ok) onAvatarUpload(r.data.avatar_url);else onError(r.error);
          case 4:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function handleFileChange(_x) {
      return _ref2.apply(this, arguments);
    };
  }();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 24,
      overflow: 'hidden',
      marginBottom: 20,
      boxShadow: '0 2px 10px rgba(12,68,124,0.07)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 90,
      position: 'relative',
      overflow: 'hidden',
      background: "linear-gradient(135deg, #07304F 0%, ".concat(C.navy, " 52%, #1A6BB5 100%)")
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 700 90",
    width: "100%",
    height: "90",
    style: {
      position: 'absolute',
      inset: 0,
      opacity: 0.3
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M -20 60 C 120 10, 320 5, 520 40 S 640 70, 740 30",
    fill: "none",
    stroke: "rgba(241,239,232,0.9)",
    strokeWidth: "2",
    strokeDasharray: "4 10",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("g", {
    transform: "translate(502,36)"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M9 0C4.1 0 0 4 0 9c0 6.6 9 16 9 16s9-9.4 9-16C18 4 14 0 9 0Z",
    fill: C.amber
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "9",
    r: "3",
    fill: "rgba(255,255,255,0.9)"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 28px 24px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "m-wrap",
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 18,
      marginTop: -28,
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: function onClick() {
      return !uploading && fileRef.current && fileRef.current.click();
    },
    onMouseEnter: function onMouseEnter() {
      return setHoverAvatar(true);
    },
    onMouseLeave: function onMouseLeave() {
      return setHoverAvatar(false);
    },
    style: {
      width: 80,
      height: 80,
      borderRadius: '50%',
      background: avatarUrl ? 'transparent' : C.amber,
      border: '4px solid #fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 4px 16px rgba(239,159,39,0.30)',
      flexShrink: 0,
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden'
    }
  }, avatarUrl ? /*#__PURE__*/React.createElement("img", {
    src: avatarUrl,
    alt: name,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      borderRadius: '50%'
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 28,
      color: '#fff'
    }
  }, initials), (hoverAvatar || uploading) && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: '50%',
      background: 'rgba(0,0,0,0.42)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: uploading ? 'loader' : 'camera',
    size: 20,
    color: "#fff"
  }))), /*#__PURE__*/React.createElement("input", {
    ref: fileRef,
    type: "file",
    accept: "image/png,image/jpeg,image/webp,image/gif",
    onChange: handleFileChange,
    style: {
      display: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      paddingBottom: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 24,
      color: C.navy,
      lineHeight: 1.1
    }
  }, name), email && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.ocean,
      marginTop: 2
    }
  }, email)), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      paddingBottom: 4
    }
  }, /*#__PURE__*/React.createElement(VBtn, {
    variant: "outline",
    size: "sm",
    icon: "pencil",
    onClick: function onClick() {
      window.location.href = '/app/settings#edit-profile';
    }
  }, "Edit profile"))), bio && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: C.fb,
      fontSize: 14,
      color: C.fg2,
      lineHeight: 1.6,
      marginBottom: 16,
      maxWidth: 520
    }
  }, bio), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      flexWrap: 'wrap'
    }
  }, (profile === null || profile === void 0 ? void 0 : profile.home_airport) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plane",
    size: 14,
    color: C.ocean
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.fg3
    }
  }, "Based at ", profile.home_airport)))));
}

// ─── Edit Profile Card ────────────────────────────────────────
function EditProfileCard(_ref3) {
  var profile = _ref3.profile,
    onSaved = _ref3.onSaved;
  var _useState5 = useState({
      full_name: (profile === null || profile === void 0 ? void 0 : profile.full_name) || '',
      phone: (profile === null || profile === void 0 ? void 0 : profile.phone) || '',
      home_airport: (profile === null || profile === void 0 ? void 0 : profile.home_airport) || '',
      bio: (profile === null || profile === void 0 ? void 0 : profile.bio) || ''
    }),
    _useState6 = _slicedToArray(_useState5, 2),
    form = _useState6[0],
    setForm = _useState6[1];
  var _useState7 = useState(false),
    _useState8 = _slicedToArray(_useState7, 2),
    saving = _useState8[0],
    setSaving = _useState8[1];
  var _useState9 = useState(false),
    _useState0 = _slicedToArray(_useState9, 2),
    success = _useState0[0],
    setSuccess = _useState0[1];
  var _useState1 = useState(''),
    _useState10 = _slicedToArray(_useState1, 2),
    error = _useState10[0],
    setError = _useState10[1];
  useEffect(function () {
    if (profile) setForm({
      full_name: profile.full_name || '',
      phone: profile.phone || '',
      home_airport: profile.home_airport || '',
      bio: profile.bio || ''
    });
  }, [profile]);
  var set = function set(k) {
    return function (e) {
      setForm(function (f) {
        return _objectSpread(_objectSpread({}, f), {}, _defineProperty({}, k, e.target.value));
      });
      setSuccess(false);
      setError('');
    };
  };
  var handleSave = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var r;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (form.full_name.trim()) {
              _context2.n = 1;
              break;
            }
            setError("Full name can't be empty.");
            return _context2.a(2);
          case 1:
            setSaving(true);
            setSuccess(false);
            setError('');
            _context2.n = 2;
            return Voya.api('/api/profile', {
              method: 'POST',
              body: form
            });
          case 2:
            r = _context2.v;
            setSaving(false);
            if (r.ok) {
              _context2.n = 3;
              break;
            }
            setError(r.error);
            return _context2.a(2);
          case 3:
            setSuccess(true);
            Voya.setUserName(r.data.profile.full_name);
            if (onSaved) onSaved(r.data.profile);
            setTimeout(function () {
              return setSuccess(false);
            }, 3000);
          case 4:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return function handleSave() {
      return _ref4.apply(this, arguments);
    };
  }();
  var inputStyle = {
    width: '100%',
    fontFamily: C.fb,
    fontSize: 14,
    padding: '10px 14px',
    borderRadius: 12,
    border: "1.5px solid ".concat(C.borderDefault),
    background: C.sky,
    color: C.ink,
    outline: 'none',
    transition: 'border-color 140ms'
  };
  var labelStyle = {
    display: 'block',
    fontFamily: C.fb,
    fontWeight: 600,
    fontSize: 12,
    color: C.fg3,
    marginBottom: 6
  };
  var fields = [{
    key: 'full_name',
    label: 'Full name',
    placeholder: 'Your full name',
    type: 'text'
  }, {
    key: 'phone',
    label: 'Phone',
    placeholder: '+91 98765 43210',
    type: 'tel'
  }, {
    key: 'home_airport',
    label: 'Home airport',
    placeholder: 'e.g. BOM, DEL, BLR',
    type: 'text'
  }];
  return /*#__PURE__*/React.createElement("div", {
    id: "edit-profile",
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
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 10,
      background: 'rgba(55,138,221,0.12)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "user-round",
    size: 16,
    color: C.ocean
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 16,
      color: C.navy
    }
  }, "Edit profile")), /*#__PURE__*/React.createElement("div", {
    className: "m-stack",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 14
    }
  }, fields.map(function (f) {
    return /*#__PURE__*/React.createElement("div", {
      key: f.key
    }, /*#__PURE__*/React.createElement("label", {
      style: labelStyle
    }, f.label), /*#__PURE__*/React.createElement("input", {
      type: f.type,
      value: form[f.key],
      onChange: set(f.key),
      placeholder: f.placeholder,
      style: inputStyle,
      onFocus: function onFocus(e) {
        return e.target.style.borderColor = C.ocean;
      },
      onBlur: function onBlur(e) {
        return e.target.style.borderColor = C.borderDefault;
      }
    }));
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      gridColumn: '1 / -1'
    }
  }, /*#__PURE__*/React.createElement("label", {
    style: labelStyle
  }, "Bio"), /*#__PURE__*/React.createElement("textarea", {
    value: form.bio,
    onChange: set('bio'),
    placeholder: "Tell fellow travelers about yourself\u2026",
    rows: 3,
    style: _objectSpread(_objectSpread({}, inputStyle), {}, {
      resize: 'vertical',
      lineHeight: 1.5
    }),
    onFocus: function onFocus(e) {
      return e.target.style.borderColor = C.ocean;
    },
    onBlur: function onBlur(e) {
      return e.target.style.borderColor = C.borderDefault;
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: handleSave,
    disabled: saving,
    style: {
      padding: '10px 24px',
      borderRadius: 99,
      border: 0,
      background: success ? 'rgba(47,165,106,0.12)' : C.ocean,
      color: success ? '#1e7a4d' : '#fff',
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 14,
      cursor: saving ? 'wait' : 'pointer',
      opacity: saving ? 0.7 : 1,
      display: 'flex',
      alignItems: 'center',
      gap: 7,
      boxShadow: success ? 'none' : '0 6px 20px rgba(55,138,221,0.28)',
      transition: 'all 220ms'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: success ? 'check' : saving ? 'loader' : 'save',
    size: 14,
    color: success ? '#1e7a4d' : '#fff'
  }), success ? 'Saved!' : saving ? 'Saving…' : 'Save profile'), success && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: '#1e7a4d'
    }
  }, "Profile updated successfully."), /*#__PURE__*/React.createElement(VNotice, null, error)));
}

// ─── Derived travel stats (all from the user's saved trips) ──
function computeStats(trips) {
  var list = trips || [];
  var completed = list.filter(function (t) {
    return t.status === 'completed';
  });
  var destinations = new Set(list.map(function (t) {
    return t.destination.trim().toLowerCase();
  }));
  return {
    total: list.length,
    completed: completed.length,
    upcoming: list.filter(function (t) {
      return t.status === 'upcoming';
    }).length,
    wishlist: list.filter(function (t) {
      return t.status === 'wishlist';
    }).length,
    destinations: destinations.size,
    daysTravelled: completed.reduce(function (n, t) {
      return n + (Number(t.days) || 0);
    }, 0),
    longest: list.reduce(function (n, t) {
      return Math.max(n, Number(t.days) || 0);
    }, 0),
    biggestGroup: list.reduce(function (n, t) {
      return Math.max(n, Number(t.travelers) || 0);
    }, 0)
  };
}

// ─── Stats Strip ──────────────────────────────────────────────
function StatsStrip(_ref5) {
  var stats = _ref5.stats;
  var items = [{
    val: stats.destinations,
    label: 'Destinations',
    icon: 'globe-2',
    color: C.ocean
  }, {
    val: stats.completed,
    label: 'Trips taken',
    icon: 'map',
    color: '#2FA56A'
  }, {
    val: stats.daysTravelled,
    label: 'Days travelled',
    icon: 'calendar',
    color: C.amber
  }, {
    val: stats.wishlist,
    label: 'On wishlist',
    icon: 'heart',
    color: '#E8859C'
  }, {
    val: stats.upcoming,
    label: 'Upcoming',
    icon: 'clock',
    color: C.navy
  }];
  return /*#__PURE__*/React.createElement("div", {
    className: "m-wrap",
    style: {
      display: 'flex',
      gap: 12,
      marginBottom: 20
    }
  }, items.map(function (s) {
    return /*#__PURE__*/React.createElement("div", {
      key: s.label,
      style: {
        flex: '1 1 100px',
        background: '#fff',
        borderRadius: 18,
        padding: '16px 14px',
        boxShadow: '0 2px 8px rgba(12,68,124,0.06)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 36,
        borderRadius: 10,
        background: "".concat(s.color, "18"),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: s.icon,
      size: 17,
      color: s.color
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 22,
        color: C.navy,
        lineHeight: 1
      }
    }, s.val), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fb,
        fontSize: 11,
        color: C.fg3,
        textAlign: 'center'
      }
    }, s.label));
  }));
}

// ─── Achievements ─────────────────────────────────────────────
function Achievements(_ref6) {
  var stats = _ref6.stats;
  var badges = [{
    icon: 'map-pin-plus',
    label: 'First Plan',
    earned: stats.total >= 1,
    note: 'Save your first itinerary'
  }, {
    icon: 'plane-takeoff',
    label: 'First Trip',
    earned: stats.completed >= 1,
    note: 'Mark a trip as completed'
  }, {
    icon: 'calendar',
    label: 'Booked In',
    earned: stats.upcoming >= 1,
    note: 'Have an upcoming trip'
  }, {
    icon: 'globe-2',
    label: 'Explorer',
    earned: stats.destinations >= 3,
    note: 'Plan 3 different destinations'
  }, {
    icon: 'heart',
    label: 'Dreamer',
    earned: stats.wishlist >= 5,
    note: 'Save 5 trips to your wishlist'
  }, {
    icon: 'moon',
    label: 'Long Haul',
    earned: stats.longest >= 10,
    note: 'Plan a trip of 10+ days'
  }, {
    icon: 'users',
    label: 'Group Trip',
    earned: stats.biggestGroup >= 4,
    note: 'Plan for 4+ travelers'
  }, {
    icon: 'map',
    label: 'World Citizen',
    earned: stats.destinations >= 10,
    note: 'Plan 10 different destinations'
  }];
  var earned = badges.filter(function (b) {
    return b.earned;
  }).length;
  return /*#__PURE__*/React.createElement("div", {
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
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 32,
      height: 32,
      borderRadius: 10,
      background: 'rgba(239,159,39,0.14)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "award",
    size: 16,
    color: C.amber
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 16,
      color: C.navy
    }
  }, "Achievements"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3,
      marginLeft: 4
    }
  }, earned, " of ", badges.length, " earned")), /*#__PURE__*/React.createElement("div", {
    className: "m-2col",
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 12
    }
  }, badges.map(function (b) {
    return /*#__PURE__*/React.createElement("div", {
      key: b.label,
      title: b.note,
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        padding: '14px 10px',
        borderRadius: 16,
        background: b.earned ? C.sky : 'rgba(44,44,42,0.04)',
        opacity: b.earned ? 1 : 0.45,
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 48,
        height: 48,
        borderRadius: '50%',
        border: "2px solid ".concat(b.earned ? C.navy : C.borderDefault),
        background: b.earned ? C.navy : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: b.icon,
      size: 20,
      color: b.earned ? '#fff' : C.fg3
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 11,
        color: b.earned ? C.navy : C.fg3,
        textAlign: 'center',
        lineHeight: 1.3
      }
    }, b.label), b.earned && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 16,
        height: 16,
        borderRadius: '50%',
        background: '#2FA56A',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 9,
      color: "#fff"
    })));
  })));
}

// ─── Passport stamps: one per completed destination ───────────
function CountriesVisited(_ref7) {
  var trips = _ref7.trips;
  var byDest = {};
  (trips || []).filter(function (t) {
    return t.status === 'completed';
  }).forEach(function (t) {
    var key = t.destination.trim().toLowerCase();
    var prev = byDest[key];
    var date = t.endDate || t.startDate;
    if (!prev) byDest[key] = {
      flag: t.flag,
      name: t.destination,
      trips: 1,
      date: date
    };else {
      prev.trips += 1;
      if ((Voya.parseDate(date) || 0) > (Voya.parseDate(prev.date) || 0)) prev.date = date;
    }
  });
  var countries = Object.values(byDest);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      borderRadius: 20,
      padding: '22px 24px',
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
      background: 'rgba(55,138,221,0.12)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "stamp",
    size: 16,
    color: C.ocean
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 16,
      color: C.navy
    }
  }, "Passport stamps")), countries.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.fg3,
      lineHeight: 1.5
    }
  }, "Mark a trip as Completed in My Trips to collect your first stamp.") : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, countries.map(function (c) {
    return /*#__PURE__*/React.createElement("div", {
      key: c.name,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '9px 12px',
        borderRadius: 12,
        background: C.sky
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 22
      }
    }, c.flag), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 13.5,
        color: C.navy
      }
    }, c.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fb,
        fontSize: 11,
        color: C.fg3
      }
    }, c.trips, " ", c.trips === 1 ? 'trip' : 'trips')), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: C.fb,
        fontSize: 12,
        color: C.fg3
      }
    }, fmtDate(c.date, {
      month: 'short',
      year: 'numeric'
    })));
  })));
}

// ─── Recent Activity: latest saved trips ──────────────────────
function timeAgo(iso) {
  var d = Voya.parseDate(iso);
  if (!d) return '';
  var s = Math.max(0, (Date.now() - d.getTime()) / 1000);
  if (s < 60) return 'just now';
  var units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
  for (var _i = 0, _units = units; _i < _units.length; _i++) {
    var _units$_i = _slicedToArray(_units[_i], 2),
      u = _units$_i[0],
      n = _units$_i[1];
    if (s >= n) {
      var v = Math.floor(s / n);
      return "".concat(v, " ").concat(u).concat(v === 1 ? '' : 's', " ago");
    }
  }
  return '';
}
function RecentActivity(_ref8) {
  var trips = _ref8.trips;
  var verbs = {
    wishlist: {
      icon: 'bookmark',
      color: C.ocean,
      text: function text(d) {
        return "Saved ".concat(d, " to wishlist");
      }
    },
    planning: {
      icon: 'map-pin-plus',
      color: C.amber,
      text: function text(d) {
        return "Planning ".concat(d);
      }
    },
    upcoming: {
      icon: 'plane-takeoff',
      color: C.navy,
      text: function text(d) {
        return "".concat(d, " trip is upcoming");
      }
    },
    completed: {
      icon: 'check-circle',
      color: '#2FA56A',
      text: function text(d) {
        return "Completed ".concat(d, " trip");
      }
    }
  };
  var activity = (trips || []).slice(0, 5).map(function (t) {
    var v = verbs[t.status] || verbs.planning;
    return _objectSpread(_objectSpread({}, v), {}, {
      text: v.text(t.destination),
      sub: "".concat(t.days, " day").concat(Number(t.days) === 1 ? '' : 's').concat(t.cities ? ' · ' + t.cities : ''),
      time: timeAgo(t.createdAt)
    });
  });
  return /*#__PURE__*/React.createElement("div", {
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
    name: "activity",
    size: 16,
    color: C.fg2
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 16,
      color: C.navy
    }
  }, "Recent activity")), activity.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.fg3,
      lineHeight: 1.5
    }
  }, "No trips yet. ", /*#__PURE__*/React.createElement("a", {
    href: "/app/plan",
    style: {
      color: C.ocean,
      fontWeight: 600,
      textDecoration: 'none'
    }
  }, "Plan your first one \u2192")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 0
    }
  }, activity.map(function (a, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        paddingBottom: 14,
        borderBottom: i < activity.length - 1 ? "1px solid ".concat(C.borderSoft) : 'none',
        marginBottom: i < activity.length - 1 ? 14 : 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 36,
        height: 36,
        borderRadius: 10,
        flexShrink: 0,
        background: "".concat(a.color, "18"),
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: a.icon,
      size: 17,
      color: a.color
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 13.5,
        color: C.navy
      }
    }, a.text), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fb,
        fontSize: 12,
        color: C.fg3,
        marginTop: 1
      }
    }, a.sub)), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fb,
        fontSize: 11,
        color: C.fg3,
        whiteSpace: 'nowrap'
      }
    }, a.time));
  })));
}

// ─── Trips taken (Profile) ────────────────────────────────────
function TripsTaken(_ref9) {
  var trips = _ref9.trips;
  var order = {
    completed: 0,
    upcoming: 1,
    planning: 2,
    wishlist: 3
  };
  var label = {
    completed: 'Completed',
    upcoming: 'Upcoming',
    planning: 'Planning',
    wishlist: 'Wishlist'
  };
  var tone = {
    completed: C.success,
    upcoming: C.navy,
    planning: C.amber,
    wishlist: C.ocean
  };
  var list = (trips || []).slice().sort(function (a, b) {
    var _order$a$status, _order$b$status;
    return ((_order$a$status = order[a.status]) !== null && _order$a$status !== void 0 ? _order$a$status : 9) - ((_order$b$status = order[b.status]) !== null && _order$b$status !== void 0 ? _order$b$status : 9);
  });
  return /*#__PURE__*/React.createElement("div", {
    "data-testid": "trips-taken",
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
      background: 'rgba(55,138,221,0.12)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map",
    size: 16,
    color: C.ocean
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 16,
      color: C.navy,
      flex: 1
    }
  }, "Your trips"), /*#__PURE__*/React.createElement("a", {
    href: "/app/trips",
    style: {
      fontFamily: C.fb,
      fontSize: 12.5,
      color: C.ocean,
      fontWeight: 600,
      textDecoration: 'none'
    }
  }, "Manage \u2192")), list.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 13,
      color: C.fg3
    }
  }, "No trips yet. ", /*#__PURE__*/React.createElement("a", {
    href: "/app/plan",
    style: {
      color: C.ocean,
      fontWeight: 600,
      textDecoration: 'none'
    }
  }, "Plan your first one \u2192")) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, list.slice(0, 8).map(function (t) {
    return /*#__PURE__*/React.createElement("a", {
      key: t.id,
      href: "/app/trips?trip=".concat(encodeURIComponent(t.id)),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '10px 12px',
        borderRadius: 12,
        background: C.sky,
        textDecoration: 'none'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 20
      }
    }, t.flag || '✈️'), /*#__PURE__*/React.createElement("div", {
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
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, t.destination), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: C.fb,
        fontSize: 12,
        color: C.fg3
      }
    }, [Voya.formatDate(t.startDate), "".concat(t.days, " day").concat(Number(t.days) === 1 ? '' : 's')].filter(Boolean).join(' · '))), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: C.fd,
        fontWeight: 700,
        fontSize: 10.5,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: tone[t.status] || C.fg3
      }
    }, label[t.status] || t.status));
  })));
}
