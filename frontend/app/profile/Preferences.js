// Generated from frontend/app/profile/Preferences.jsx by scripts/build_frontend.mjs (Babel 7.29.0). Do not edit.
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var e, t, r = "function" == typeof Symbol ? Symbol : {}, n = r.iterator || "@@iterator", o = r.toStringTag || "@@toStringTag"; function i(r, n, o, i) { var c = n && n.prototype instanceof Generator ? n : Generator, u = Object.create(c.prototype); return _regeneratorDefine2(u, "_invoke", function (r, n, o) { var i, c, u, f = 0, p = o || [], y = !1, G = { p: 0, n: 0, v: e, a: d, f: d.bind(e, 4), d: function d(t, r) { return i = t, c = 0, u = e, G.n = r, a; } }; function d(r, n) { for (c = r, u = n, t = 0; !y && f && !o && t < p.length; t++) { var o, i = p[t], d = G.p, l = i[2]; r > 3 ? (o = l === n) && (u = i[(c = i[4]) ? 5 : (c = 3, 3)], i[4] = i[5] = e) : i[0] <= d && ((o = r < 2 && d < i[1]) ? (c = 0, G.v = n, G.n = i[1]) : d < l && (o = r < 3 || i[0] > n || n > l) && (i[4] = r, i[5] = n, G.n = l, c = 0)); } if (o || r > 1) return a; throw y = !0, n; } return function (o, p, l) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && d(p, l), c = p, u = l; (t = c < 2 ? e : u) || !y;) { i || (c ? c < 3 ? (c > 1 && (G.n = -1), d(c, u)) : G.n = u : G.v = u); try { if (f = 2, i) { if (c || (o = "next"), t = i[o]) { if (!(t = t.call(i, u))) throw TypeError("iterator result is not an object"); if (!t.done) return t; u = t.value, c < 2 && (c = 0); } else 1 === c && (t = i["return"]) && t.call(i), c < 2 && (u = TypeError("The iterator does not provide a '" + o + "' method"), c = 1); i = e; } else if ((t = (y = G.n < 0) ? u : r.call(n, G)) !== a) break; } catch (t) { i = e, c = 1, u = t; } finally { f = 1; } } return { value: t, done: y }; }; }(r, o, i), !0), u; } var a = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} t = Object.getPrototypeOf; var c = [][n] ? t(t([][n]())) : (_regeneratorDefine2(t = {}, n, function () { return this; }), t), u = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(c); function f(e) { return Object.setPrototypeOf ? Object.setPrototypeOf(e, GeneratorFunctionPrototype) : (e.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(e, o, "GeneratorFunction")), e.prototype = Object.create(u), e; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(u, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, o, "GeneratorFunction"), _regeneratorDefine2(u), _regeneratorDefine2(u, o, "Generator"), _regeneratorDefine2(u, n, function () { return this; }), _regeneratorDefine2(u, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: f }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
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
// profile/Preferences.jsx — "What Voya remembers": view, edit and delete the
// travel preferences the AI agent uses (stored server-side in user_preferences).

function TravelPreferencesCard(_ref) {
  var onToast = _ref.onToast;
  var _React$useState = React.useState(null),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    prefs = _React$useState2[0],
    setPrefs = _React$useState2[1]; // last saved
  var _React$useState3 = React.useState(null),
    _React$useState4 = _slicedToArray(_React$useState3, 2),
    draft = _React$useState4[0],
    setDraft = _React$useState4[1]; // being edited
  var _React$useState5 = React.useState(null),
    _React$useState6 = _slicedToArray(_React$useState5, 2),
    fields = _React$useState6[0],
    setFields = _React$useState6[1];
  var _React$useState7 = React.useState({}),
    _React$useState8 = _slicedToArray(_React$useState7, 2),
    adding = _React$useState8[0],
    setAdding = _React$useState8[1];
  var _React$useState9 = React.useState(false),
    _React$useState0 = _slicedToArray(_React$useState9, 2),
    saving = _React$useState0[0],
    setSaving = _React$useState0[1];
  var _React$useState1 = React.useState(''),
    _React$useState10 = _slicedToArray(_React$useState1, 2),
    error = _React$useState10[0],
    setError = _React$useState10[1];
  React.useEffect(function () {
    Voya.api('/api/preferences').then(function (r) {
      if (!r.ok) {
        setError(r.error);
        return;
      }
      setPrefs(r.data.preferences);
      setDraft(r.data.preferences);
      setFields(r.data.fields);
    });
  }, []);
  React.useEffect(function () {
    if (window.lucide) window.lucide.createIcons();
  });
  if (error && !draft) return /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(VNotice, null, error));
  if (!draft || !fields) return null;
  var dirty = JSON.stringify(prefs) !== JSON.stringify(draft);
  var setKey = function setKey(k, v) {
    setError('');
    setDraft(function (d) {
      var n = _objectSpread({}, d);
      if (v && (!Array.isArray(v) || v.length)) n[k] = v;else delete n[k];
      return n;
    });
  };
  var addItem = function addItem(k) {
    var v = (adding[k] || '').trim();
    if (!v) return;
    var cur = draft[k] || [];
    if (!cur.some(function (x) {
      return x.toLowerCase() === v.toLowerCase();
    })) setKey(k, [].concat(_toConsumableArray(cur), [v]));
    setAdding(function (a) {
      return _objectSpread(_objectSpread({}, a), {}, _defineProperty({}, k, ''));
    });
  };
  var save = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var r;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            setSaving(true);
            setError('');
            _context.n = 1;
            return Voya.api('/api/preferences', {
              method: 'PUT',
              body: {
                preferences: draft
              }
            });
          case 1:
            r = _context.v;
            setSaving(false);
            if (r.ok) {
              _context.n = 2;
              break;
            }
            setError(r.error);
            return _context.a(2);
          case 2:
            setPrefs(r.data.preferences);
            setDraft(r.data.preferences);
            onToast && onToast('Preferences saved');
          case 3:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function save() {
      return _ref2.apply(this, arguments);
    };
  }();
  var clearAll = /*#__PURE__*/function () {
    var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2() {
      var r;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            if (window.confirm('Forget all your travel preferences? Voya will stop personalising plans with them.')) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            _context2.n = 2;
            return Voya.api('/api/preferences', {
              method: 'DELETE'
            });
          case 2:
            r = _context2.v;
            if (r.ok) {
              _context2.n = 3;
              break;
            }
            setError(r.error);
            return _context2.a(2);
          case 3:
            setPrefs({});
            setDraft({});
            onToast && onToast('Preferences cleared');
          case 4:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return function clearAll() {
      return _ref3.apply(this, arguments);
    };
  }();
  var labelStyle = {
    display: 'block',
    fontFamily: C.fb,
    fontWeight: 600,
    fontSize: 12,
    color: C.fg3,
    marginBottom: 6
  };
  var inputStyle = {
    flex: 1,
    minWidth: 0,
    fontFamily: C.fb,
    fontSize: 13,
    padding: '7px 12px',
    borderRadius: 10,
    border: "1.5px solid ".concat(C.borderDefault),
    background: C.sky,
    color: C.ink,
    outline: 'none'
  };
  var empty = Object.keys(prefs || {}).length === 0;
  return /*#__PURE__*/React.createElement("div", {
    id: "travel-preferences",
    "data-testid": "travel-preferences",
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
      marginBottom: 6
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
    name: "sparkles",
    size: 16,
    color: C.amber
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 16,
      color: C.navy
    }
  }, "Travel preferences")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 12.5,
      color: C.fg3,
      marginBottom: 18
    }
  }, "What Voya AI remembers to personalise your plans. ", empty && 'Tell Voya AI what you like (e.g. "I prefer beaches and cafes") or add it here.'), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px 20px'
    },
    className: "m-stack"
  }, Object.entries(fields.lists).map(function (_ref4) {
    var _ref5 = _slicedToArray(_ref4, 2),
      k = _ref5[0],
      label = _ref5[1];
    return /*#__PURE__*/React.createElement("div", {
      key: k
    }, /*#__PURE__*/React.createElement("label", {
      style: labelStyle
    }, label), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 6,
        marginBottom: 6
      }
    }, (draft[k] || []).map(function (item) {
      return /*#__PURE__*/React.createElement("span", {
        key: item,
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          gap: 4,
          padding: '4px 6px 4px 11px',
          borderRadius: 999,
          background: C.sky,
          color: C.navy,
          fontFamily: C.fb,
          fontSize: 12
        }
      }, item, /*#__PURE__*/React.createElement("button", {
        "aria-label": "Remove ".concat(item),
        onClick: function onClick() {
          return setKey(k, draft[k].filter(function (x) {
            return x !== item;
          }));
        },
        style: {
          border: 0,
          background: 'transparent',
          cursor: 'pointer',
          padding: 2,
          display: 'flex'
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "x",
        size: 12,
        color: C.fg3
      })));
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("input", {
      value: adding[k] || '',
      placeholder: "Add\u2026",
      maxLength: 60,
      style: inputStyle,
      onChange: function onChange(e) {
        return setAdding(function (a) {
          return _objectSpread(_objectSpread({}, a), {}, _defineProperty({}, k, e.target.value));
        });
      },
      onKeyDown: function onKeyDown(e) {
        return e.key === 'Enter' && addItem(k);
      }
    }), /*#__PURE__*/React.createElement(VBtn, {
      variant: "sky",
      size: "sm",
      onClick: function onClick() {
        return addItem(k);
      }
    }, "Add")));
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: labelStyle
  }, fields.text.pace), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, fields.pace_values.map(function (p) {
    return /*#__PURE__*/React.createElement(VChip, {
      key: p,
      tone: "sky",
      size: "md",
      active: draft.pace === p,
      onClick: function onClick() {
        return setKey('pace', draft.pace === p ? '' : p);
      }
    }, p[0].toUpperCase() + p.slice(1));
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
    style: labelStyle
  }, fields.text.budget), /*#__PURE__*/React.createElement("input", {
    value: draft.budget || '',
    placeholder: "e.g. mid-range, under \u20B950,000",
    maxLength: 60,
    style: _objectSpread(_objectSpread({}, inputStyle), {}, {
      width: '100%'
    }),
    onChange: function onChange(e) {
      return setKey('budget', e.target.value);
    }
  }))), error && /*#__PURE__*/React.createElement(VNotice, {
    style: {
      marginTop: 14
    }
  }, error), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 18,
      flexWrap: 'wrap',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(VBtn, {
    variant: "primary",
    size: "sm",
    icon: "check",
    onClick: save,
    style: {
      opacity: dirty && !saving ? 1 : 0.5,
      pointerEvents: dirty && !saving ? 'auto' : 'none'
    }
  }, saving ? 'Saving…' : 'Save preferences'), dirty && /*#__PURE__*/React.createElement(VBtn, {
    variant: "ghost",
    size: "sm",
    onClick: function onClick() {
      return setDraft(prefs);
    }
  }, "Undo changes"), !empty && /*#__PURE__*/React.createElement(VBtn, {
    variant: "ghost",
    size: "sm",
    icon: "trash-2",
    onClick: clearAll,
    style: {
      color: C.danger
    }
  }, "Forget all")));
}
