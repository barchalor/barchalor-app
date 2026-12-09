
importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyD74zIkwLsTjv_u_vdYqOy5Kv4pRDzd8hI",
  authDomain: "barchalor.firebaseapp.com",
  projectId: "barchalor",
  storageBucket: "barchalor.firebasestorage.app",
  messagingSenderId: "404904480968",
  appId: "1:404904480968:web:f53c8182ee4202dc8795fd"
});

const messaging = firebase.messaging();

const BARCHALOR_URL = "https://barchalor.github.io/barchalor-app/";
const BARCHALOR_ICON = BARCHALOR_URL + "favicon.ico";

messaging.onBackgroundMessage((payload) => {
  const title =
    payload?.notification?.title ||
    payload?.data?.title ||
    "Barchalor";

  const body =
    payload?.notification?.body ||
    payload?.data?.body ||
    "You have a new notification.";

  self.registration.showNotification(title, {
    body: body,
    icon: BARCHALOR_ICON,
    badge: BARCHALOR_ICON,
    data: {
      url: payload?.data?.url || BARCHALOR_URL
    }
  });
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const target =
    event.notification.data?.url || BARCHALOR_URL;

  event.waitUntil(
    (async () => {
      const windows = await clients.matchAll({
        type: "window",
        includeUncontrolled: true
      });

      for (const client of windows) {
        if ("focus" in client) {
          await client.focus();

          if ("navigate" in client) {
            await client.navigate(target);
          }

          return;
        }
      }

      if (clients.openWindow) {
        await clients.openWindow(target);
      }
    })()
  );
});
