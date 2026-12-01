// Generated from frontend/app/dashboard/agent.jsx by scripts/build_frontend.mjs (Babel 7.29.0). Do not edit.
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
// dashboard/agent.jsx — Voya AI travel agent (chat card on the dashboard)
// Talks to /api/agent/stream: shows each tool step live, previews the itinerary,
// and only saves when the traveller presses "Save to My Trips" (/api/agent/confirm).

var AGENT_CONV_KEY = 'voya_agent_conversation';
var GREETING = 'Hey! Tell me where you want to go — I can plan a full trip, check the weather, find places, adjust a plan or remember what you like. ✈️';
function readConvId() {
  try {
    return localStorage.getItem(AGENT_CONV_KEY) || '';
  } catch (e) {
    return '';
  }
}
function writeConvId(id) {
  try {
    id ? localStorage.setItem(AGENT_CONV_KEY, id) : localStorage.removeItem(AGENT_CONV_KEY);
  } catch (e) {}
}

// ─── Tool steps ("Checking weather…") ─────────────────────────
function AgentSteps(_ref) {
  var steps = _ref.steps;
  if (!steps || !steps.length) return null;
  var icon = {
    running: 'loader',
    done: 'check',
    error: 'x',
    unavailable: 'minus'
  };
  var color = {
    running: C.ocean,
    done: C.success,
    error: C.danger,
    unavailable: C.fg3
  };
  return /*#__PURE__*/React.createElement("div", {
    "data-testid": "agent-steps",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      padding: '2px 0'
    }
  }, steps.map(function (s, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: s.tool + i,
      style: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 7,
        fontFamily: C.fb,
        fontSize: 12,
        color: C.fg2
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon[s.status] || 'circle',
      size: 13,
      color: color[s.status] || C.fg3,
      style: {
        marginTop: 2,
        animation: s.status === 'running' ? 'spin 1s linear infinite' : 'none'
      }
    }), /*#__PURE__*/React.createElement("span", null, s.label.replace('…', ''), s.detail && /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.fg3
      }
    }, " \xB7 ", s.detail)));
  }));
}

// ─── Itinerary preview card inside the chat ───────────────────
function ItineraryPreview(_ref2) {
  var itin = _ref2.itin,
    conversationId = _ref2.conversationId,
    saved = _ref2.saved,
    saving = _ref2.saving,
    onSave = _ref2.onSave;
  var b = itin.budget_summary || {};
  var v = itin.verification || {};
  var money = b.total_formatted ? b.budget_formatted ? "".concat(b.total_formatted, " est. \xB7 ").concat(b.over_budget ? b.remaining_formatted.replace('-', '') + ' over' : b.remaining_formatted + ' left') : "".concat(b.total_formatted, " est.") : '';
  return /*#__PURE__*/React.createElement("div", {
    "data-testid": "itinerary-preview",
    style: {
      background: '#fff',
      border: "1.5px solid ".concat(C.borderDefault),
      borderRadius: 14,
      padding: '12px 13px',
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "has-photo",
    style: {
      height: 84,
      margin: '-12px -13px 2px',
      borderRadius: '13px 13px 0 0',
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(160deg,#6FAAEA 0%,#378ADD 55%,#07304F 100%)'
    }
  }, /*#__PURE__*/React.createElement(PhotoLayer, {
    place: itin.destination,
    photo: itin.photo,
    width: 640,
    overlay: "linear-gradient(to bottom, transparent 50%, rgba(7,48,79,0.35))"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 15,
      color: C.navy
    }
  }, itin.days.length, "-day ", itin.destination, " trip"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 11.5,
      color: C.fg3,
      marginTop: 2
    }
  }, Voya.formatDate(itin.start_date, {
    month: 'short',
    day: 'numeric'
  }), " \u2013 ", Voya.formatDate(itin.end_date, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }), ' · ', itin.travelers, " traveller", itin.travelers > 1 ? 's' : '')), money && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: C.fb,
      fontSize: 12,
      color: b.over_budget ? C.danger : C.fg2
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "wallet",
    size: 13,
    color: b.over_budget ? C.danger : C.ocean
  }), " ", money), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 3
    }
  }, itin.days.slice(0, 4).map(function (d) {
    return /*#__PURE__*/React.createElement("div", {
      key: d.day,
      style: {
        fontFamily: C.fb,
        fontSize: 12,
        color: C.ink,
        display: 'flex',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.ocean,
        fontWeight: 600,
        flexShrink: 0
      }
    }, "D", d.day), /*#__PURE__*/React.createElement("span", {
      style: {
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, d.title));
  }), itin.days.length > 4 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 11.5,
      color: C.fg3
    }
  }, "+ ", itin.days.length - 4, " more days")), v.total > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 11,
      color: C.fg3
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "map-pin",
    size: 11,
    color: C.fg3
  }), " ", v.verified, " of ", v.total, " stops verified on the map \xB7 costs are estimates"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, saved ? /*#__PURE__*/React.createElement(VBtn, {
    variant: "sky",
    size: "sm",
    icon: "check",
    onClick: function onClick() {
      window.location.href = '/app/trips';
    }
  }, "Saved \xB7 View in My Trips") : /*#__PURE__*/React.createElement(VBtn, {
    variant: "primary",
    size: "sm",
    icon: "bookmark",
    onClick: onSave,
    style: {
      opacity: saving ? 0.6 : 1
    }
  }, saving ? 'Saving…' : 'Save to My Trips'), /*#__PURE__*/React.createElement(VBtn, {
    variant: "ghost",
    size: "sm",
    trailing: "arrow-right",
    onClick: function onClick() {
      window.location.href = "/app/plan?conversation=".concat(encodeURIComponent(conversationId));
    }
  }, "Open full plan")));
}

// ─── Past conversations ───────────────────────────────────────
function AgentHistory(_ref3) {
  var onPick = _ref3.onPick,
    onClose = _ref3.onClose;
  var _React$useState = React.useState(null),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    list = _React$useState2[0],
    setList = _React$useState2[1];
  var _React$useState3 = React.useState(''),
    _React$useState4 = _slicedToArray(_React$useState3, 2),
    error = _React$useState4[0],
    setError = _React$useState4[1];
  React.useEffect(function () {
    Voya.api('/api/conversations').then(function (r) {
      return r.ok ? setList(r.data.conversations) : setError(r.error);
    });
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    "data-testid": "agent-history",
    style: {
      padding: '10px 14px',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      maxHeight: 360,
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 13,
      color: C.navy
    }
  }, "Past conversations"), /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    style: {
      border: 0,
      background: 'none',
      cursor: 'pointer',
      fontFamily: C.fb,
      fontSize: 12,
      color: C.ocean
    }
  }, "Back to chat")), error && /*#__PURE__*/React.createElement(VNotice, null, error), list === null && !error && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3
    }
  }, "Loading\u2026"), list && list.length === 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3
    }
  }, "No conversations yet."), list && list.map(function (c) {
    return /*#__PURE__*/React.createElement("button", {
      key: c.id,
      onClick: function onClick() {
        return onPick(c.id);
      },
      style: {
        textAlign: 'left',
        border: "1px solid ".concat(C.borderSoft),
        background: C.sky,
        borderRadius: 10,
        padding: '8px 10px',
        cursor: 'pointer',
        fontFamily: C.fb
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12.5,
        color: C.ink,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, c.title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 11,
        color: C.fg3
      }
    }, Voya.formatDate((c.updated_at || '').slice(0, 10))));
  }));
}

// ─── The chat card ────────────────────────────────────────────
function AIAssistant() {
  var greeting = {
    r: 'voya',
    t: GREETING
  };
  var _React$useState5 = React.useState(''),
    _React$useState6 = _slicedToArray(_React$useState5, 2),
    input = _React$useState6[0],
    setInput = _React$useState6[1];
  var _React$useState7 = React.useState([greeting]),
    _React$useState8 = _slicedToArray(_React$useState7, 2),
    msgs = _React$useState8[0],
    setMsgs = _React$useState8[1];
  var _React$useState9 = React.useState(false),
    _React$useState0 = _slicedToArray(_React$useState9, 2),
    busy = _React$useState0[0],
    setBusy = _React$useState0[1];
  var _React$useState1 = React.useState([]),
    _React$useState10 = _slicedToArray(_React$useState1, 2),
    liveSteps = _React$useState10[0],
    setLiveSteps = _React$useState10[1];
  var _React$useState11 = React.useState(readConvId()),
    _React$useState12 = _slicedToArray(_React$useState11, 2),
    convId = _React$useState12[0],
    setConvId = _React$useState12[1];
  var _React$useState13 = React.useState(null),
    _React$useState14 = _slicedToArray(_React$useState13, 2),
    draft = _React$useState14[0],
    setDraft = _React$useState14[1]; // latest itinerary in this conversation
  var _React$useState15 = React.useState(false),
    _React$useState16 = _slicedToArray(_React$useState15, 2),
    saved = _React$useState16[0],
    setSaved = _React$useState16[1];
  var _React$useState17 = React.useState(false),
    _React$useState18 = _slicedToArray(_React$useState17, 2),
    saving = _React$useState18[0],
    setSaving = _React$useState18[1];
  var _React$useState19 = React.useState(false),
    _React$useState20 = _slicedToArray(_React$useState19, 2),
    showHistory = _React$useState20[0],
    setShowHistory = _React$useState20[1];
  var chatRef = React.useRef(null);
  var cardRef = React.useRef(null);
  React.useEffect(function () {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [msgs, busy, liveSteps]);
  var loadConversation = React.useCallback(function (id) {
    if (!id) return;
    Voya.api("/api/conversations/".concat(encodeURIComponent(id))).then(function (r) {
      if (!r.ok) {
        writeConvId('');
        setConvId('');
        return;
      } // deleted or not ours: start fresh
      var loaded = r.data.messages.map(function (m) {
        return {
          r: m.role === 'user' ? 'user' : 'voya',
          t: m.content
        };
      });
      var d = r.data.conversation.draft_itinerary;
      if (d) {
        // show the plan preview under the latest assistant message
        for (var i = loaded.length - 1; i >= 0; i--) if (loaded[i].r === 'voya') {
          loaded[i].preview = true;
          break;
        }
      }
      setMsgs([greeting].concat(_toConsumableArray(loaded)));
      setDraft(d || null);
      setSaved(Boolean(d && d.saved_trip_id));
      setConvId(id);
      writeConvId(id);
    });
  }, []);
  React.useEffect(function () {
    loadConversation(readConvId());
  }, [loadConversation]);
  var newChat = function newChat() {
    writeConvId('');
    setConvId('');
    setMsgs([greeting]);
    setDraft(null);
    setSaved(false);
    setShowHistory(false);
  };
  var confirmSave = /*#__PURE__*/function () {
    var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee() {
      var r;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (!(!convId || saving || saved)) {
              _context.n = 1;
              break;
            }
            return _context.a(2);
          case 1:
            setSaving(true);
            _context.n = 2;
            return Voya.api('/api/agent/confirm', {
              method: 'POST',
              body: {
                conversation_id: convId,
                action: 'save_trip'
              }
            });
          case 2:
            r = _context.v;
            setSaving(false);
            if (r.ok) {
              setSaved(true);
              setMsgs(function (m) {
                return [].concat(_toConsumableArray(m), [{
                  r: 'voya',
                  t: r.data.reply,
                  steps: r.data.steps
                }]);
              });
            } else {
              setMsgs(function (m) {
                return [].concat(_toConsumableArray(m), [{
                  r: 'error',
                  t: r.error
                }]);
              });
            }
          case 3:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function confirmSave() {
      return _ref4.apply(this, arguments);
    };
  }();
  var send = /*#__PURE__*/function () {
    var _ref5 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(text) {
      var msg, steps, res, out;
      return _regenerator().w(function (_context2) {
        while (1) switch (_context2.n) {
          case 0:
            msg = (text !== null && text !== void 0 ? text : input).trim();
            if (!(!msg || busy)) {
              _context2.n = 1;
              break;
            }
            return _context2.a(2);
          case 1:
            if (!(/^save( it| this)?( to my trips)?$/i.test(msg) && draft && !saved)) {
              _context2.n = 2;
              break;
            }
            setInput('');
            return _context2.a(2, confirmSave());
          case 2:
            setInput('');
            setShowHistory(false);
            setMsgs(function (m) {
              return [].concat(_toConsumableArray(m), [{
                r: 'user',
                t: msg
              }]);
            });
            setBusy(true);
            setLiveSteps([]);
            steps = [];
            _context2.n = 3;
            return Voya.stream('/api/agent/stream', {
              message: msg,
              conversation_id: convId || undefined
            }, function (ev) {
              if (ev.type === 'conversation') {
                setConvId(ev.conversation_id);
                writeConvId(ev.conversation_id);
              }
              if (ev.type === 'step') {
                var i = steps.findIndex(function (s) {
                  return s.tool === ev.tool;
                });
                if (i >= 0) steps[i] = _objectSpread(_objectSpread({}, steps[i]), ev);else steps.push(ev);
                setLiveSteps(steps.slice());
              }
            }, '/api/agent/chat');
          case 3:
            res = _context2.v;
            setBusy(false);
            setLiveSteps([]);
            if (res.ok) {
              _context2.n = 4;
              break;
            }
            setMsgs(function (m) {
              return [].concat(_toConsumableArray(m), [{
                r: 'error',
                t: res.error
              }]);
            });
            return _context2.a(2);
          case 4:
            out = res.result;
            if (out.conversation_id) {
              setConvId(out.conversation_id);
              writeConvId(out.conversation_id);
            }
            if (out.itinerary_changed && out.itinerary) {
              setDraft(out.itinerary);
              setSaved(Boolean(out.itinerary.saved_trip_id));
            }
            if ((out.steps || []).some(function (st) {
              return st.tool === 'generate_itinerary';
            })) window.dispatchEvent(new Event('voya:searches-changed'));
            if (out.itinerary && out.itinerary.saved_trip_id) setSaved(true);
            setMsgs(function (m) {
              return [].concat(_toConsumableArray(m), [{
                r: 'voya',
                t: out.reply,
                steps: (out.steps || []).filter(function (s) {
                  return s.tool !== 'understand';
                }),
                preview: out.itinerary_changed && out.itinerary ? true : false,
                suggestions: out.suggestions || []
              }]);
            });
          case 5:
            return _context2.a(2);
        }
      }, _callee2);
    }));
    return function send(_x) {
      return _ref5.apply(this, arguments);
    };
  }();

  // The dashboard search bar sends its query here.
  React.useEffect(function () {
    var onAsk = function onAsk(e) {
      if (cardRef.current) cardRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
      send(e.detail);
    };
    window.addEventListener('voya:ask', onAsk);
    return function () {
      return window.removeEventListener('voya:ask', onAsk);
    };
  });
  var expanded = msgs.length > 1 || busy;
  var lastPreview = function () {
    for (var i = msgs.length - 1; i >= 0; i--) if (msgs[i].preview) return i;
    return -1;
  }();
  return /*#__PURE__*/React.createElement("div", {
    ref: cardRef
  }, /*#__PURE__*/React.createElement(VCard, {
    padding: 0,
    radius: 20,
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "linear-gradient(135deg, ".concat(C.navy, " 0%, ").concat(C.ocean, " 100%)"),
      padding: '14px 18px',
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      background: C.amber,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "sparkles",
    size: 18,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 15,
      color: '#fff'
    }
  }, "Voya AI"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 11,
      color: 'rgba(241,239,232,0.60)'
    }
  }, "Your travel agent")), /*#__PURE__*/React.createElement("button", {
    title: "Past conversations",
    "aria-label": "Past conversations",
    onClick: function onClick() {
      return setShowHistory(function (s) {
        return !s;
      });
    },
    style: {
      border: 0,
      background: 'rgba(255,255,255,0.12)',
      borderRadius: 8,
      width: 28,
      height: 28,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "history",
    size: 14,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("button", {
    title: "New chat",
    "aria-label": "New chat",
    onClick: newChat,
    style: {
      border: 0,
      background: 'rgba(255,255,255,0.12)',
      borderRadius: 8,
      width: 28,
      height: 28,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "plus",
    size: 15,
    color: "#fff"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: busy ? C.amber : '#2FA56A',
      transition: 'background 300ms'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: C.fb,
      fontSize: 11,
      color: 'rgba(241,239,232,0.70)'
    }
  }, busy ? 'Working…' : 'Online'))), showHistory ? /*#__PURE__*/React.createElement(AgentHistory, {
    onClose: function onClose() {
      return setShowHistory(false);
    },
    onPick: function onPick(id) {
      setShowHistory(false);
      loadConversation(id);
    }
  }) : /*#__PURE__*/React.createElement("div", {
    ref: chatRef,
    "data-testid": "agent-messages",
    style: {
      padding: '12px 14px 6px',
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      maxHeight: expanded ? 420 : 185,
      overflowY: 'auto',
      transition: 'max-height 250ms'
    }
  }, msgs.map(function (m, i) {
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "fade-up",
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: m.r === 'user' ? 'flex-end' : 'flex-start',
        gap: 6
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: '88%',
        padding: '8px 12px',
        borderRadius: m.r === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
        background: m.r === 'user' ? C.ocean : m.r === 'error' ? 'rgba(226,85,61,0.10)' : C.sky,
        color: m.r === 'user' ? '#fff' : m.r === 'error' ? C.danger : C.ink,
        fontFamily: C.fb,
        fontSize: 13,
        lineHeight: 1.5,
        display: 'flex',
        flexDirection: 'column',
        gap: 6
      }
    }, m.steps && m.steps.length > 0 && /*#__PURE__*/React.createElement(AgentSteps, {
      steps: m.steps
    }), /*#__PURE__*/React.createElement("span", {
      "data-testid": m.r === 'voya' ? 'agent-reply' : undefined
    }, m.t)), i === lastPreview && draft && /*#__PURE__*/React.createElement("div", {
      style: {
        width: '100%'
      }
    }, /*#__PURE__*/React.createElement(ItineraryPreview, {
      itin: draft,
      conversationId: convId,
      saved: saved,
      saving: saving,
      onSave: confirmSave
    })), i === msgs.length - 1 && !busy && m.suggestions && m.suggestions.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 6,
        flexWrap: 'wrap'
      }
    }, m.suggestions.filter(function (s) {
      return !(saved && s === 'Save to My Trips');
    }).map(function (s) {
      return /*#__PURE__*/React.createElement(VChip, {
        key: s,
        tone: "sky",
        size: "sm",
        onClick: function onClick() {
          return s === 'Save to My Trips' ? confirmSave() : send(s);
        }
      }, s);
    })));
  }), busy && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px 14px',
      borderRadius: '14px 14px 14px 4px',
      background: C.sky,
      display: 'flex',
      flexDirection: 'column',
      gap: 6
    }
  }, liveSteps.length > 0 ? /*#__PURE__*/React.createElement(AgentSteps, {
    steps: liveSteps
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 5,
      alignItems: 'center'
    }
  }, [0, 1, 2].map(function (i) {
    return /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        width: 6,
        height: 6,
        borderRadius: '50%',
        background: C.fg3,
        display: 'inline-block',
        animation: "dotPulse 1.2s ease-in-out ".concat(i * 0.18, "s infinite")
      }
    });
  }))))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 14px 14px',
      display: 'flex',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: input,
    onChange: function onChange(e) {
      return setInput(e.target.value);
    },
    onKeyDown: function onKeyDown(e) {
      return e.key === 'Enter' && send();
    },
    placeholder: "Plan a trip, ask about weather\u2026",
    disabled: busy,
    maxLength: 2000,
    style: {
      flex: 1,
      minWidth: 0,
      padding: '9px 13px',
      border: "1.5px solid ".concat(C.borderDefault),
      borderRadius: 12,
      outline: 'none',
      background: C.sky,
      fontFamily: C.fb,
      fontSize: 13,
      color: C.ink,
      opacity: busy ? 0.65 : 1
    }
  }), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      return send();
    },
    disabled: busy,
    "aria-label": "Send",
    style: {
      width: 36,
      height: 36,
      borderRadius: 10,
      border: 0,
      background: busy ? C.borderDefault : C.ocean,
      cursor: busy ? 'default' : 'pointer',
      flexShrink: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background 200ms'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "send",
    size: 15,
    color: "#fff"
  })))));
}
