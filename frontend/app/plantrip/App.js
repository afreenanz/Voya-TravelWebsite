// Generated from frontend/app/plantrip/App.jsx by scripts/build_frontend.mjs (Babel 7.29.0). Do not edit.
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
// plantrip/App.jsx — Voya Plan Trip root
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect,
  useRef = _React.useRef;

// ─── Destination metadata for display ─────────────────────────
var DEST_META = {
  'Thailand': {
    flag: '🇹🇭',
    cities: 'Bangkok · Phuket · Phi Phi',
    gradient: 'linear-gradient(160deg,#6FAAEA 0%,#378ADD 55%,#07304F 100%)'
  },
  'Bali': {
    flag: '🇮🇩',
    cities: 'Ubud · Seminyak · Uluwatu',
    gradient: 'linear-gradient(160deg,#A8D8A8 0%,#2E8B57 55%,#1B4332 100%)'
  },
  'Japan': {
    flag: '🇯🇵',
    cities: 'Tokyo · Kyoto · Osaka',
    gradient: 'linear-gradient(160deg,#FFD0DA 0%,#E8859C 50%,#0C447C 100%)'
  },
  'Dubai': {
    flag: '🇦🇪',
    cities: 'Downtown · Marina · Desert',
    gradient: 'linear-gradient(160deg,#FBE5BD 0%,#F2B650 45%,#87520A 100%)'
  },
  'Goa': {
    flag: '🇮🇳',
    cities: 'North Goa · South Goa',
    gradient: 'linear-gradient(160deg,#F6CD83 0%,#EF9F27 55%,#87520A 100%)'
  },
  'Maldives': {
    flag: '🇲🇻',
    cities: 'Malé · Maafushi · Baa Atoll',
    gradient: 'linear-gradient(160deg,#B2EBF2 0%,#00ACC1 55%,#006064 100%)'
  },
  'Vietnam': {
    flag: '🇻🇳',
    cities: 'Hanoi · Hoi An · Ho Chi Minh',
    gradient: 'linear-gradient(160deg,#FFCDD2 0%,#E53935 55%,#7F0000 100%)'
  },
  'Switzerland': {
    flag: '🇨🇭',
    cities: 'Zurich · Interlaken · Geneva',
    gradient: 'linear-gradient(160deg,#E8F5E9 0%,#43A047 55%,#1B5E20 100%)'
  },
  'Paris': {
    flag: '🇫🇷',
    cities: 'Eiffel Tower · Marais · Montmartre',
    gradient: 'linear-gradient(160deg,#EDE7F6 0%,#7E57C2 55%,#311B92 100%)'
  },
  'New York': {
    flag: '🇺🇸',
    cities: 'Manhattan · Brooklyn · Queens',
    gradient: 'linear-gradient(160deg,#E3F2FD 0%,#1E88E5 55%,#0D47A1 100%)'
  }
};
function lookupFlag(dest) {
  var hit = (window.DESTINATIONS_LIST || []).find(function (d) {
    return d.name.toLowerCase() === (dest || '').toLowerCase();
  });
  return hit ? hit.flag : null;
}
function buildTripFromApiResponse(apiData, formInputData) {
  var _formInputData$styleL;
  var meta = DEST_META[apiData.destination] || {};
  var itinerary = (apiData.days || []).map(function (d) {
    return {
      day: d.day,
      title: d.title || "Day ".concat(d.day),
      theme: d.theme || '',
      activities: (d.activities || []).map(function (act) {
        return {
          time: act.time || '',
          icon: act.icon || 'map-pin',
          name: act.name || '',
          note: act.note || ''
        };
      })
    };
  });
  return {
    id: null,
    // not saved yet
    destination: apiData.destination,
    cities: apiData.cities || meta.cities || apiData.destination,
    flag: formInputData && formInputData.flag || meta.flag || lookupFlag(apiData.destination) || '✈️',
    budget: formInputData.budget,
    days: itinerary.length,
    startDate: formInputData.startDate,
    // ISO YYYY-MM-DD; formatted at render
    endDate: formInputData.endDate,
    status: 'planning',
    travelers: formInputData.travelers,
    travelStyle: ((_formInputData$styleL = formInputData.styleLabels) === null || _formInputData$styleL === void 0 ? void 0 : _formInputData$styleL.join(', ')) || apiData.travel_style || '',
    gradient: meta.gradient || 'linear-gradient(160deg,#6FAAEA 0%,#378ADD 55%,#07304F 100%)',
    itinerary: itinerary,
    costBreakdown: apiData.cost_breakdown || null,
    budgetSummary: apiData.budget_summary || null,
    photo: apiData.photo || null,
    transport: apiData.transport || ''
  };
}

// ─── Loading screen ───────────────────────────────────────────
function LoadingView(_ref) {
  var dest = _ref.dest;
  var steps = ['Reading your trip details…', 'Picking real places for each day…', 'Building your day-by-day plan…', 'Estimating costs for your budget…', 'Almost there — polishing your itinerary ✈️'];
  var _useState = useState(0),
    _useState2 = _slicedToArray(_useState, 2),
    step = _useState2[0],
    setStep = _useState2[1];
  var _useState3 = useState(0),
    _useState4 = _slicedToArray(_useState3, 2),
    pct = _useState4[0],
    setPct = _useState4[1];
  useEffect(function () {
    // Generation takes ~15–40s. Ease toward 95% so the bar never sits at 100%
    // while we're still waiting; the view switches as soon as the plan arrives.
    var start = Date.now();
    var pctTimer = setInterval(function () {
      var t = (Date.now() - start) / 1000;
      setPct(Math.min(95, Math.round(95 * (1 - Math.exp(-t / 14)))));
    }, 200);
    var stepTimer = setInterval(function () {
      setStep(function (s) {
        return s < steps.length - 1 ? s + 1 : s;
      });
    }, 6000);
    return function () {
      clearInterval(pctTimer);
      clearInterval(stepTimer);
    };
  }, []);
  useEffect(function () {
    if (window.lucide) window.lucide.createIcons();
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "v-main",
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: C.cream,
      padding: 40,
      minHeight: '70vh'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 36,
      position: 'relative',
      width: 260,
      height: 120
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 260 120",
    width: "260",
    height: "120"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 20 95 C 80 20, 170 10, 240 65",
    fill: "none",
    stroke: C.borderDefault,
    strokeWidth: "2",
    strokeDasharray: "4 9",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 20 95 C 80 20, 170 10, 240 65",
    fill: "none",
    stroke: C.ocean,
    strokeWidth: "2.5",
    strokeDasharray: "4 9",
    strokeLinecap: "round",
    style: {
      strokeDashoffset: 0,
      animation: 'dashFlow 1.2s linear infinite'
    }
  }), /*#__PURE__*/React.createElement("g", {
    transform: "translate(8,83) rotate(-36)"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M0 6L12 0v3.5l-6 1.5v7l2 2-4-1-2 1 2-2V7.5z",
    fill: C.ocean
  })), /*#__PURE__*/React.createElement("g", {
    transform: "translate(228,52)"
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
      fontFamily: C.fd,
      fontWeight: 700,
      fontSize: 28,
      color: C.navy,
      letterSpacing: '-0.02em',
      marginBottom: 8,
      textAlign: 'center'
    }
  }, "Crafting your ", dest, " itinerary\u2026"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: C.fb,
      fontSize: 15,
      color: C.fg3,
      marginBottom: 36,
      textAlign: 'center',
      height: 22,
      transition: 'opacity 300ms'
    }
  }, steps[step]), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 320,
      maxWidth: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 6,
      background: C.sky,
      borderRadius: 99,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: '100%',
      borderRadius: 99,
      background: "linear-gradient(90deg, ".concat(C.ocean, ", ").concat(C.amber, ")"),
      width: "".concat(pct, "%"),
      transition: 'width 80ms linear'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: 8,
      fontFamily: C.fb,
      fontSize: 12,
      color: C.fg3
    }
  }, /*#__PURE__*/React.createElement("span", null, "Voya AI"), /*#__PURE__*/React.createElement("span", null, pct, "%"))));
}

// ─── App root ─────────────────────────────────────────────────
var PATH_FOR_VIEW = {
  form: '/app/plan',
  trips: '/app/trips'
};
function PlanTripApp() {
  var params = new URLSearchParams(window.location.search);
  var _useState5 = useState(function () {
      return params.get('conversation');
    }),
    _useState6 = _slicedToArray(_useState5, 1),
    agentConv = _useState6[0];
  var _useState7 = useState(function () {
      return params.get('sample');
    }),
    _useState8 = _slicedToArray(_useState7, 1),
    sampleId = _useState8[0];
  var _useState9 = useState(function () {
      return agentConv || sampleId ? 'opening' : window.location.pathname.replace(/\/$/, '') === '/app/trips' || window.location.hash === '#trips' || params.get('trip') ? 'trips' : 'form';
    }),
    _useState0 = _slicedToArray(_useState9, 2),
    view = _useState0[0],
    setView = _useState0[1];
  var _useState1 = useState(function () {
      return params.get('trip');
    }),
    _useState10 = _slicedToArray(_useState1, 1),
    openTripId = _useState10[0];
  var _useState11 = useState(function () {
      return params.get('destination') || '';
    }),
    _useState12 = _slicedToArray(_useState11, 1),
    prefillDest = _useState12[0];
  var _useState13 = useState(null),
    _useState14 = _slicedToArray(_useState13, 2),
    formData = _useState14[0],
    setFormData = _useState14[1];
  var _useState15 = useState(null),
    _useState16 = _slicedToArray(_useState15, 2),
    formInputData = _useState16[0],
    setFormInputData = _useState16[1];
  var _useState17 = useState(null),
    _useState18 = _slicedToArray(_useState17, 2),
    selectedTrip = _useState18[0],
    setSelectedTrip = _useState18[1];
  var _useState19 = useState(''),
    _useState20 = _slicedToArray(_useState19, 2),
    genError = _useState20[0],
    setGenError = _useState20[1];

  // Keep the address bar in sync so refresh / back land on the same view.
  useEffect(function () {
    var path = PATH_FOR_VIEW[view];
    if (path && window.location.pathname !== path) window.history.replaceState(null, '', path);
  }, [view]);
  var handleGenerate = /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(data) {
      var r;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            setFormInputData(data);
            setGenError('');
            setView('loading');
            _context.n = 1;
            return Voya.api('/api/generate-trip', {
              method: 'POST',
              body: {
                destination: data.dest,
                from_city: data.from || '',
                budget: data.budget,
                travel_style: data.styleLabels.join(', '),
                travelers: data.travelers,
                start_date: data.startDate,
                end_date: data.endDate,
                transport: data.transport || 'any'
              }
            });
          case 1:
            r = _context.v;
            if (!(!r.ok || !r.data.itinerary)) {
              _context.n = 2;
              break;
            }
            setGenError(r.error || 'Failed to generate itinerary. Please try again.');
            setView('form');
            return _context.a(2);
          case 2:
            setFormData(buildTripFromApiResponse(r.data.itinerary, data));
            setView('itinerary');
          case 3:
            return _context.a(2);
        }
      }, _callee);
    }));
    return function handleGenerate(_x) {
      return _ref2.apply(this, arguments);
    };
  }();

  // "Open full plan" from the AI agent: show the conversation's draft in the normal itinerary view.
  useEffect(function () {
    if (!agentConv) return;
    Voya.api("/api/conversations/".concat(encodeURIComponent(agentConv))).then(function (r) {
      var d = r.ok && r.data.conversation.draft_itinerary;
      if (!d) {
        setGenError(r.ok ? 'That conversation has no trip plan yet.' : r.error);
        setView('form');
        return;
      }
      var trip = buildTripFromApiResponse(d, {
        budget: d.budget || (d.budget_summary || {}).total_formatted || '',
        startDate: d.start_date,
        endDate: d.end_date,
        travelers: d.travelers,
        styleLabels: d.interests || []
      });
      if (d.saved_trip_id) {
        setSelectedTrip(_objectSpread(_objectSpread({}, trip), {}, {
          id: d.saved_trip_id
        }));
        setView('tripDetail');
      } else {
        setFormData(trip);
        setView('itinerary');
      }
    });
  }, [agentConv]);

  // Ready-made itinerary from Explore / the dashboard (no AI call needed).
  useEffect(function () {
    if (!sampleId) return;
    fetch('/app/explore/samples.json').then(function (r) {
      return r.json();
    }).then(function (list) {
      var s = list.find(function (x) {
        return x.id === sampleId;
      });
      if (!s) {
        setGenError("That sample itinerary isn't available.");
        setView('form');
        return;
      }
      var trip = buildTripFromApiResponse(s, {
        budget: s.budget_summary.total_formatted,
        startDate: '',
        endDate: '',
        travelers: s.travelers,
        styleLabels: [s.title]
      });
      setFormData(_objectSpread(_objectSpread({}, trip), {}, {
        isSample: true
      }));
      setView('itinerary');
    })["catch"](function () {
      setGenError("Couldn't load that itinerary.");
      setView('form');
    });
  }, [sampleId]);
  var handleSelectTrip = function handleSelectTrip(trip) {
    setSelectedTrip(trip);
    setView('tripDetail');
  };
  var handleSetView = function handleSetView(v) {
    setView(v);
    if (v !== 'tripDetail') setSelectedTrip(null);
  };
  useEffect(function () {
    if (window.lucide) window.lucide.createIcons();
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "v-shell",
    style: {
      display: 'flex',
      height: '100vh',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(PTSidebar, {
    activeView: view,
    onSetView: handleSetView
  }), view === 'form' && /*#__PURE__*/React.createElement(PlanForm, {
    onGenerate: handleGenerate,
    error: genError,
    initial: formInputData || (prefillDest ? {
      dest: prefillDest
    } : null)
  }), view === 'opening' && /*#__PURE__*/React.createElement("main", {
    className: "v-main",
    style: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: C.cream,
      fontFamily: C.fb,
      fontSize: 15,
      color: C.fg3
    }
  }, "Opening your plan\u2026"), view === 'loading' && /*#__PURE__*/React.createElement(LoadingView, {
    dest: (formInputData === null || formInputData === void 0 ? void 0 : formInputData.dest) || 'your'
  }), view === 'itinerary' && /*#__PURE__*/React.createElement(ItineraryView, {
    formData: formData,
    onBack: function onBack() {
      return agentConv ? window.location.assign('/app') : sampleId ? window.location.assign('/app/explore') : setView('form');
    }
  }), view === 'trips' && /*#__PURE__*/React.createElement(MyTripsView, {
    onSelectTrip: handleSelectTrip,
    openTripId: openTripId,
    onNewTrip: function onNewTrip() {
      return setView('form');
    }
  }), view === 'tripDetail' && selectedTrip && /*#__PURE__*/React.createElement(ItineraryView, {
    trip: selectedTrip,
    isSaved: true,
    onBack: function onBack() {
      return agentConv ? window.location.assign('/app') : setView('trips');
    }
  }));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(PlanTripApp, null));
