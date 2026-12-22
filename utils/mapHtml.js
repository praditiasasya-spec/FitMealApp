// HTML peta Leaflet + OpenStreetMap, dipakai di WebView (native) dan iframe (web).
export function buildMapHtml({ center, stores }) {
  const data = JSON.stringify({
    c: center,
    s: stores.map((s) => ({ id: s.id, n: s.name, l: s.label, d: s.distText, la: s.lat, lo: s.lng })),
  }).replace(/</g, '\\u003c');

  return [
    '<!DOCTYPE html><html><head><meta charset="utf-8"/>',
    '<meta name="viewport" content="width=device-width,initial-scale=1"/>',
    '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css"/>',
    '<style>html,body,#map{height:100%;margin:0;background:#e9efe4}</style></head><body><div id="map"></div>',
    '<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js"></script>',
    '<script>',
    'var D=' + data + ';',
    'function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\\"":"&quot;"}[c];});}',
    'function send(o){var s=JSON.stringify(o);if(window.ReactNativeWebView){window.ReactNativeWebView.postMessage(s);}else if(window.parent!==window){window.parent.postMessage(s,"*");}}',
    'var map=L.map("map").setView([D.c.lat,D.c.lng],14);',
    'L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"&copy; OpenStreetMap"}).addTo(map);',
    'var pts=[[D.c.lat,D.c.lng]];var markers={};',
    'if(D.c.accuracy){L.circle([D.c.lat,D.c.lng],{radius:D.c.accuracy,color:"#1E6FEB",weight:1,fillOpacity:0.12}).addTo(map);}',
    'L.circleMarker([D.c.lat,D.c.lng],{radius:8,color:"#fff",weight:3,fillColor:"#1E6FEB",fillOpacity:1}).addTo(map).bindTooltip("Lokasimu");',
    'D.s.forEach(function(s,i){',
    ' var m=L.circleMarker([s.la,s.lo],{radius:9,color:"#fff",weight:2,fillColor:"#2F5D3A",fillOpacity:1}).addTo(map);',
    ' m.bindPopup("<b>"+esc(s.n)+"</b><br>"+esc(s.l)+" · "+esc(s.d));',
    ' m.on("click",function(){send({type:"select",id:s.id});});',
    ' markers[s.id]=m; if(i<15){pts.push([s.la,s.lo]);}',
    '});',
    'if(pts.length>1){map.fitBounds(L.latLngBounds(pts).pad(0.15));}',
    'window.focusStore=function(id){var m=markers[id];if(m){map.setView(m.getLatLng(),17);m.openPopup();}};',
    'window.addEventListener("message",function(e){var d=e.data;if(typeof d==="string"){try{d=JSON.parse(d);}catch(x){return;}}if(d&&d.type==="focus"){window.focusStore(d.id);}});',
    '</script></body></html>',
  ].join('\n');
}
