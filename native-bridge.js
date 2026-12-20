/* BladderCare Connect — guarded Capacitor bridge.
   On the plain web/PWA build window.Capacitor is undefined and every
   function below is a safe no-op, so GitHub Pages keeps working.
   In the native wrapper it uses @capacitor/local-notifications and
   @capacitor/preferences when those plugins are installed. */
(function () {
  "use strict";
  var Cap = window.Capacitor || null;
  function plugin(name) {
    return Cap && Cap.Plugins && Cap.Plugins[name] ? Cap.Plugins[name] : null;
  }
  function isNative() { return !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform()); }

  /* Rolling reminder queue: iOS caps pending local notifications at 64,
     so schedule at most ~3 days of timed-voiding alerts and refresh the
     queue whenever the app returns to the foreground. Permission is
     requested only when the user saves reminders (never on onboarding). */
  function buildQueue(reminders, days) {
    var out = [], now = new Date();
    if (!reminders || !reminders.interval || !reminders.start) return out;
    var parts = String(reminders.start).split(":");
    for (var d = 0; d < (days || 3); d++) {
      var t = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d,
        Number(parts[0]) || 8, Number(parts[1]) || 0, 0, 0);
      while (t.getHours() < 22) {
        if (t > now) out.push(new Date(t.getTime()));
        t = new Date(t.getTime() + reminders.interval * 60000);
      }
    }
    return out.slice(0, 60); /* stay under the iOS 64 cap */
  }

  function scheduleReminders() {
    var LN = plugin("LocalNotifications");
    if (!isNative() || !LN) return Promise.resolve({ native: false });
    var reminders = null;
    try { reminders = JSON.parse(localStorage.getItem("bc_reminders") || "null"); } catch (e) {}
    var queue = buildQueue(reminders, 3);
    return LN.requestPermissions().then(function (perm) {
      if (perm && perm.display !== "granted") return { native: true, granted: false };
      return LN.getPending().then(function (pending) {
        var ids = (pending.notifications || []).map(function (n) { return { id: n.id }; });
        var cancel = ids.length ? LN.cancel({ notifications: ids }) : Promise.resolve();
        return cancel.then(function () {
          if (!queue.length) return { native: true, scheduled: 0 };
          return LN.schedule({
            notifications: queue.map(function (when, i) {
              return {
                id: 1000 + i,
                title: "BladderCare Connect",
                body: "Bathroom break time. Walk calmly — no rushing.",
                schedule: { at: when, allowWhileIdle: true }
              };
            })
          }).then(function () { return { native: true, scheduled: queue.length }; });
        });
      });
    }).catch(function () { return { native: true, error: true }; });
  }

  /* Preferences migration shim: copy bc_* keys from localStorage (which
     iOS may evict in a plain web context) into native Preferences.
     localStorage stays the source of truth until a native build is
     clinically reviewed and tested; nothing is deleted here. */
  function migrateToPreferences() {
    var Prefs = plugin("Preferences");
    if (!isNative() || !Prefs) return Promise.resolve({ native: false });
    var keys = Object.keys(localStorage).filter(function (k) { return k.indexOf("bc_") === 0; });
    return Promise.all(keys.map(function (k) {
      return Prefs.set({ key: k, value: localStorage.getItem(k) });
    })).then(function () { return { native: true, copied: keys.length }; })
      .catch(function () { return { native: true, error: true }; });
  }

  function haptic(style) {
    var H = plugin("Haptics");
    if (isNative() && H && H.impact) { H.impact({ style: style || "MEDIUM" }).catch(function () {}); return; }
    if (navigator.vibrate) navigator.vibrate(style === "HEAVY" ? [120, 60, 120] : 80);
  }

  var App = plugin("App");
  if (isNative() && App && App.addListener) {
    App.addListener("appStateChange", function (state) {
      if (state && state.isActive) { scheduleReminders(); migrateToPreferences(); }
    });
  }
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) scheduleReminders();
  });

  window.BCNative = {
    isNative: isNative,
    buildQueue: buildQueue,
    scheduleReminders: scheduleReminders,
    migrateToPreferences: migrateToPreferences,
    haptic: haptic
  };
})();
