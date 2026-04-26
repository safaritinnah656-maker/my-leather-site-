/* =========================================================
   MONITORING (lightweight, optional)
   - Set window.MONITORING_ENDPOINT to enable remote reports.
   ========================================================= */
(function () {
  'use strict';

  if (typeof window === 'undefined') return;

  var endpoint = window.MONITORING_ENDPOINT || '';
  if (!endpoint) return;

  function send(type, payload) {
    try {
      var body = JSON.stringify({
        type: type,
        payload: payload || {},
        url: window.location.href,
        userAgent: navigator.userAgent,
        ts: new Date().toISOString()
      });

      if (navigator.sendBeacon) {
        var blob = new Blob([body], { type: 'application/json' });
        navigator.sendBeacon(endpoint, blob);
      } else {
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: body,
          keepalive: true
        }).catch(function () {});
      }
    } catch (e) {
      // Never break app flow for monitoring failures.
    }
  }

  window.addEventListener('error', function (event) {
    send('error', {
      message: event.message || 'Unknown error',
      source: event.filename || '',
      line: event.lineno || 0,
      column: event.colno || 0
    });
  });

  window.addEventListener('unhandledrejection', function (event) {
    var reason = event.reason;
    send('unhandledrejection', {
      message: reason && reason.message ? reason.message : String(reason || 'Unhandled rejection')
    });
  });
})();
