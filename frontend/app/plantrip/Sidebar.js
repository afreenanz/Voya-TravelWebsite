// Generated from frontend/app/plantrip/Sidebar.jsx by scripts/build_frontend.mjs (Babel 7.29.0). Do not edit.
"use strict";

// plantrip/Sidebar.jsx — Plan page uses the shared sidebar; "Plan a trip" and
// "My Trips" switch views in-page instead of reloading.
function PTSidebar(_ref) {
  var activeView = _ref.activeView,
    onSetView = _ref.onSetView;
  var active = activeView === 'trips' || activeView === 'tripDetail' ? 'trips' : 'plan';
  return /*#__PURE__*/React.createElement(VSidebar, {
    active: active,
    onNav: function onNav(id) {
      if (id === 'plan') {
        onSetView('form');
        return true;
      }
      if (id === 'trips') {
        onSetView('trips');
        return true;
      }
      return false;
    }
  });
}
Object.assign(window, {
  PTSidebar: PTSidebar
});
