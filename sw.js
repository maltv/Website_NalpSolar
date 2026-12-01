'use strict';
var CACHE = 'nalpsolar-v236';
var PRECACHE = [
  './index.html',
  // Webapp-Manifest + Icons des Portals (22.09.2026, Tools\Portal_Icons_Bauen.py) und die
  // Kachel-Piktogramme der Startseite (Tools\Website_Piktogramme.py)
  './manifest.json',
  './assets/img/ico-portal-192.png',
  './assets/img/ico-portal-512.png',
  './assets/img/ico-portal-maskable-512.png',
  './assets/img/ico-portal-180.png',
  './assets/img/ico/sicherheit.png',
  './assets/img/ico/lieferschein.png',   // Kachel Bestand & Lieferscheine (09.11.2026, WERKZEUGE §93)
  './assets/img/ico/tagesrapport.png',  // Kachel Tagesrapport (23.09.2026)
  './assets/img/ico/ueberstand.png',   // Kachel Schrägpfahl (22.09.2026)
  './assets/img/ico/altlasten.png',
  './assets/img/ico/pfahlkopf.png',   // Kachel Injektion Einzelbeine (28.09.2026)
  './assets/img/ico/zugprobe.png',   // Kachel Zugproben PZ3/PZ4 (29.09.2026)
  './assets/img/ico/schrauben.png',   // Kachel Deckbleche Einzelfundamente (27.10.2026)
  './assets/img/ico/wasserleitung.png',
  './assets/img/ico/vormontage.png',
  './assets/img/ico/stahlbau.png',
  './assets/img/ico/einkauf.png',
  './assets/img/ico/transporte.png',
  './assets/img/ico/karte.png',
  './assets/img/ico/spiele.png',
  './protokoll.html',
  './assets/js/nalp-protokoll.js',
  './assets/js/nalp-scan-parse.js',
  './sicherheit.html',
  './logistik.html',
  './manifest-logistik.json',
  './assets/img/ico-transporte.png',
  './assets/img/ico-transporte-192.png',   // ab 192 px, sonst bietet Chrome die Installation nie an
  './assets/img/ico-transporte-512.png',
  './assets/js/nalp-install.js',
  './lieferscheine.html',
  './vormontage.html',
  // './wasserleitung.html'   Kachel abgeschaltet 09.11.2026 (Auftrag Victor)
  './uploads/wasserleitung.json',
  './altlasten.html',
  './uploads/altlasten.json',
  // './injektion.html',   // Injektion Einzelbeine ablaufen (28.09.2026, WERKZEUGE §68)   Kachel abgeschaltet 09.11.2026 (Auftrag Victor)
  // './inventur.html',    // Inventur 2026 Perimeter/Berg/Tal, offline (02.11.2026, WERKZEUGE §87)   Kachel abgeschaltet 11.11.2026 (Auftrag Victor)
  // './uploads/inventur.json',
  // './zugproben.html',   // Zugproben PZ3/PZ4 nach BA 0269 (29.09.2026, WERKZEUGE §71)   Kachel abgeschaltet 09.11.2026 (Auftrag Victor)
  './uploads/zugproben.json',   // liest auch injektion.html (Zugproben-Beine nie als Einzelbein)
  './deckbleche.html',   // Deckbleche Einzelfundamente nach BA 0272 + Borner 09.10. (27.10.2026, WERKZEUGE §84)
  './uploads/deckbleche.json',
  // './gewinde.html',   abgeschaltet 28.08.2026 (Auftrag Victor)
  // './pfahlkopf.html',   abgeschaltet 28.08.2026 (Auftrag Victor)
  './einzelfundamente.html',
  './uploads/einzelfundamente.json',
  './uploads/einzelfundamente_no026.json',   // NO026-Liste fuer den Live-Bau der Einzelfundamente (nalp-live.js, 05.11.2026)
  './assets/js/leaflet/leaflet.js',
  './assets/js/leaflet/leaflet.css',
  './uploads/pfaehle.json',
  './uploads/bauphasen.json',
  './uploads/inventar.json',
  './uploads/perimeter_geo.json',
  './assets/img/perimeter.jpg',
  // Offline-Texterkennung fuer die Etiketten (laeuft ohne Internet im Tal)
  './assets/js/tesseract/tesseract.min.js',
  './assets/js/tesseract/worker.min.js',
  './assets/js/tesseract/tesseract-core-simd-lstm.wasm.js',
  './assets/js/tesseract/tesseract-core-lstm.wasm.js',
  './assets/js/tesseract/eng.traineddata.gz',
  './assets/img/hero.jpg',
  './assets/img/strabag-logo.png',
  './stahlbau.html',
  './uploads/maengel.json',
  './baupiste-chaos.html',
  './passstuecke-suchen.html',
  './assets/data/bpc.enc',
  './assets/js/nalp-terrain.js',
  './passstueck.html',
  // './tagesrapport.html',  // digitaler Tagesrapport (23.09.2026)   Kachel abgeschaltet 09.11.2026 (Auftrag Victor)
  // './me-messung.html',    // ME-Messung = Plattendruckversuch, offline mit PDF (02.10.2026, WERKZEUGE §76)   Kachel abgeschaltet 09.11.2026 (Auftrag Victor)
  './assets/js/jspdf.umd.min.js',   // PDF auf dem Handy bauen (me-messung.html)
  // './pfahl-lage.html',   // Schrägpfahl Lage & Auszug (22.09.2026, WERKZEUGE §64)   Kachel abgeschaltet 09.11.2026 (Auftrag Victor)
  './assets/js/nalp-passstueck-daten.js',
  // Laufende Normteil-Inventur im Tal - muss offline laufen
  './assets/js/nalp-lager.js',
  './uploads/material.json',
  './uploads/push.json',
  './assets/js/nalp-passstueck-abz.js',
  './stellen.html',
  './erfassungen.html',
  './viewer3d.html',
  './assets/js/nalp-gate.js',
  './assets/js/nalp-buildtrack.js',   // BuildTrack-Zugang (w1-Sichten, v2-Ops) der Seiten injektion/zugproben/stahlbau/verschrauben
  './assets/js/nalp-live.js',   // Portal: Tagesdateien live aus der API (05.11.2026); sonst nur fetch()
  './assets/js/nalp-auth.js',
  './assets/js/nalp-stahlteile.js',
  './assets/js/nalp-status.js',
  './uploads/tables/modultische_status.json',
  './assets/js/three/three.min.js',
  './assets/js/three/OrbitControls.js',
  './assets/js/three/CSS2DRenderer.js',
  './uploads/terrain/terrain.json',
  // Werkleitungen PZ1+PZ2+PZ3 in EINEM Layer (tools/build_leitungen.py);
  // loest werkleitungen.* + leitungen26.* ab (Victor 12.08.2026)
  './uploads/kabelblock.json',
  './uploads/ifc/leitungen.meta.json',
  './uploads/ifc/leitungen.v.bin',
  './uploads/ifc/leitungen.f.bin',
  './uploads/ifc/leitungen.e.bin',
  './uploads/ifc/erdung.meta.json',
  './uploads/ifc/erdung.v.bin',
  './uploads/ifc/erdung.f.bin',
  './uploads/tables/modultische.json',
  './uploads/tables/modultische_all.json',
  './uploads/tables/baustand.json',
  './uploads/tables/bohrstand.json',
  './uploads/tables/typen.json',
  './assets/js/leaflet/leaflet.js',
  './assets/js/leaflet/leaflet.css',
  './uploads/ortho/index.json',
  './uploads/ortho/vormontage_gebiete.jpg',
  './uploads/pk/A.meta.json',
  './uploads/pk/A_lod.v.bin',
  './uploads/pk/A_lod.f.bin',
  './uploads/pk/B.meta.json',
  './uploads/pk/B_lod.v.bin',
  './uploads/pk/B_lod.f.bin',
  './uploads/pk/D.meta.json',
  './uploads/pk/D_lod.v.bin',
  './uploads/pk/D_lod.f.bin',
  './uploads/pk/E.meta.json',
  './uploads/pk/E_lod.v.bin',
  './uploads/pk/E_lod.f.bin',
  './pk-modell.html',
  './uploads/road.json',
  './uploads/bauablauf.json',
  // './bauprogramm.html',   Kachel abgeschaltet 22.09.2026 (Auftrag Victor)
  // './5w-programm.html',   Kachel abgeschaltet 22.09.2026 (Auftrag Victor)
  // './uploads/5w.json',   Kachel abgeschaltet 22.09.2026 (Auftrag Victor)
  // './uploads/bauprogramm_gantt.json',   Kachel abgeschaltet 22.09.2026 (Auftrag Victor)
  './game.html',
  './manifest-game.json',
  // Betonspurfertiger (14.08.2026): Seite offline halten, die PDFs bewusst NICHT
  // vorladen (1.4 MB) - die holt man sich im Tal ueber WLAN
  // './betonspur.html',   Kachel abgeschaltet 22.09.2026 (Auftrag Victor)
  // 3D-Modell (18.08.2026): Seite offline halten, die STL (131 KB) laedt sie selbst nach
  // './betonspur-3d.html',   Kachel abgeschaltet 22.09.2026 (Auftrag Victor)
  // Skizzenblock (17.08.2026): Zeichnen muss auch ohne Empfang gehen; der Stand
  // liegt im localStorage, Speichern auf dem Server braucht dann Netz.
  // './skizze.html',   abgeschaltet 28.08.2026 (Auftrag Victor)
  // Pizza-Truck 21.08.2026: Speisekarte auch am Berg ohne Empfang lesbar
  // (zum Abschicken braucht es dann trotzdem Netz). Nach dem Termin raus.
  './pizza.html',
  // Stoerungsjournal (Admin): Zahlen auch ohne Empfang lesbar; das Zuordnen
  // (Verantwortlicher/Nachtrag) braucht dann trotzdem Netz.
  './stoerungen.html',
  './uploads/stoerungen/stoerungen.json',
  // Team Verschrauben (18.08.2026): muss am Berg ohne Empfang laufen -
  // Abhaken und Mangelmeldung wandern dann in die Warteschlange.
  // './verschrauben.html',   Kachel abgeschaltet 22.09.2026 (Auftrag Victor)
  './uploads/pfaehle.json',
  './uploads/tables/bereiche.json',
  // Einkauf (26.08.2026): Bedarf melden muss am Berg ohne Empfang gehen -
  // die Meldung samt Foto wartet dann in der IndexedDB-Warteschlange.
  // './einkauf.html'   Kachel abgeschaltet 09.11.2026 (Auftrag Victor)
];

self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open(CACHE).then(function(c) {
      return Promise.allSettled(PRECACHE.map(function(url) {
        // cache:'reload' (05.11.2026): beim Installieren am HTTP-Cache des Browsers vorbei vom Server holen. Sonst konnte
        // der neue Worker die ALTE Datei aus dem Browser-Cache übernehmen (auf portal.buildtrack.ch blieb so das alte
        // Code-Gate stehen).
        return c.add(new Request(url, { cache: 'reload' })).catch(function(){});
      }));
    }).then(function() { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e) {
  e.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(keys.filter(function(k){ return k !== CACHE && k.indexOf('nalp-keep-') !== 0; /* nalp-keep-kacheln = Satellitenbild offline, inventur.html 02.11.2026 */ }).map(function(k){ return caches.delete(k); }));
    }).then(function() { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e) {
  if (e.request.method !== 'GET') return;   // POSTs (z.B. Firebase-Scores) nie cachen
  var url = e.request.url;
  var isExternal = url.includes('geo.admin.ch') || url.includes('api3.geo.admin.ch');
  // portal.buildtrack.ch (05.11.2026): die API kommt dort über die eigene Adresse (/api/…); sie gilt wie api.buildtrack.ch.
  var apiUrl = url.indexOf(self.location.origin + '/api/') === 0 ? 'api.buildtrack.ch' + url.slice(self.location.origin.length) : url;

  // BuildTrack-Live-Feed (injektion.html, zugproben.html): nie über den Service Worker, sonst friert der Live-Abgleich
  // ein und in Nalpi abgehakte Beine bleiben offen. Die Seite hat ohne Netz ihre eigene Kopie (localStorage). 28.09.2026
  // Seit dem v1-Aus liest die Seite die Query-Engine-Sicht /api/w1/q/drillpoints (nalp-buildtrack.js).
  if (apiUrl.indexOf('api.buildtrack.ch/api/w1/q/drillpoints') !== -1 || apiUrl.indexOf('api.buildtrack.ch/api/v1/drillpoints/') !== -1) return;

  // Portal-Sitzung (05.11.2026): /api/v1/me nie über den Service Worker. Eine gespeicherte 200-Antwort hielte die Seite
  // ohne Netz – und nach dem Abmelden – für angemeldet; ohne Netz entscheidet nalp-buildtrack.js selbst (Merker der letzten Sitzung).
  if (apiUrl.indexOf('api.buildtrack.ch/api/v1/me') !== -1) return;

  // Firebase-RTDB (erdung-fotos.html «noch nicht übernommen», 02.10.2026): nie über den Service Worker.
  // `….json?shallow=true` endet nicht auf .json und lief deshalb cache-first – die Zahl blieb stehen.
  if (url.indexOf('firebasedatabase.app') !== -1) return;

  // Videos (pfahl-lage.html Erklärvideo, 29.09.2026): nie über den Service Worker – der Player holt Range-Stücke (206),
  // die sich nicht cachen lassen, und ein ganzes MP4 im Offline-Cache wäre nur Ballast.
  if (/\.mp4(\?|$)/.test(url)) return;

  // Erklärvideo Bauprogramm 2027 (bauprogramm-video.html, 01.12.2026): verschlüsselte Kapitel (.bin, je ~5-15 MB) nie über
  // den Service Worker – die Seite entschlüsselt selbst, ein Offline-Cache wäre nur Ballast.
  if (url.indexOf('/uploads/bp2027/video/') !== -1) return;

  // External map tiles/images: network first, fall back to cache (offline)
  if (isExternal) {
    e.respondWith(
      fetch(e.request).catch(function() { return caches.match(e.request); })
    );
    return;
  }

  // App pages + data (HTML/JSON): network first so deploys show immediately,
  // fall back to cache when offline.
  var isFresh = e.request.mode === 'navigate'
    || url.endsWith('.html') || url.endsWith('.json')
    || url.indexOf('nalp-passstueck-') !== -1   // SOLL-Daten/Konstanten: immer network first
    || apiUrl.indexOf('api.buildtrack.ch') !== -1;   // Mängel-Feed stahlbau/verschrauben: lief cache-first und blieb stehen (28.09.2026)
  if (isFresh) {
    e.respondWith(
      fetch(e.request).then(function(resp) {
        if (resp.ok) {
          var clone = resp.clone();
          caches.open(CACHE).then(function(c){ c.put(e.request, clone); });
        }
        return resp;
      }).catch(function() { return caches.match(e.request); })
    );
    return;
  }

  // Static heavy assets (js/wasm/bins): cache first, fetch + store on miss
  e.respondWith(
    caches.match(e.request).then(function(cached) {
      if (cached) return cached;
      return fetch(e.request).then(function(resp) {
        if (resp.ok) {
          var clone = resp.clone();
          caches.open(CACHE).then(function(c){ c.put(e.request, clone); });
        }
        return resp;
      });
    })
  );
});


/* ─────────── Meldung aufs Handy (Web Push) ───────────
   Der Push selbst traegt keinen Text - er weckt nur den Service Worker.
   Was gemeldet wird, steht in der Datenbank unter erfassung/nt_warnung und
   wird von Tools\Normteile_Wache.py geschrieben. So entsteht der Meldetext
   an genau einer Stelle. */
var NALP_DB = 'https://highscore-test-2e784-default-rtdb.europe-west1.firebasedatabase.app';

self.addEventListener('push', function(e) {
  e.waitUntil(
    fetch(NALP_DB + '/erfassung/nt_warnung.json', { cache: 'no-store' })
      .then(function(r) { return r.ok ? r.json() : null; })
      .catch(function() { return null; })
      .then(function(w) {
        var titel = (w && w.titel) || 'NalpSolar';
        var text = (w && w.text) || 'Neue Meldung von der Baustelle.';
        return self.registration.showNotification(titel, {
          body: text,
          icon: './assets/img/strabag-logo.png',
          tag: (w && w.thema) || 'nalp',
          renotify: true,
          data: { url: (w && w.url) || './vormontage.html#lager' }
        });
      })
  );
});

self.addEventListener('notificationclick', function(e) {
  e.notification.close();
  var ziel = (e.notification.data && e.notification.data.url) || './vormontage.html#lager';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(li) {
    for (var i = 0; i < li.length; i++) {
      if (li[i].url.indexOf('vormontage') > -1 && 'focus' in li[i]) return li[i].focus();
    }
    return clients.openWindow(ziel);
  }));
});
