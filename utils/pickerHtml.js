// Peta Leaflet + OpenStreetMap untuk MEMILIH lokasi: ketuk peta atau geser pin.
// Dipakai di WebView (native) dan iframe (web). Pesan keluar: {type:'pick', lat, lng}.
// Pesan masuk (web) / fungsi global (native): window.moveTo(lat, lng, accuracy, zoom).
export function buildPickerHtml({ lat, lng, zoom, hasPin, accuracy }) {
  const data = JSON.stringify({ lat, lng, zoom, hasPin: !!hasPin, acc: accuracy || 0 });

  return [
    '<!DOCTYPE html><html><head><meta charset="utf-8"/>',
    '<meta name="viewport" content="width=device-width,initial-scale=1"/>',
    '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css"/>',
    '<style>',
    'html,body,#map{height:100%;margin:0;background:#e9efe4}',
    '.pin{width:30px;height:30px;background:#2F5D3A;border:3px solid #fff;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 3px 8px rgba(0,0,0,.4)}',
    '.pin:after{content:"";position:absolute;width:10px;height:10px;background:#fff;border-radius:50%;top:7px;left:7px}',
    '.hint{position:absolute;left:8px;bottom:8px;z-index:999;background:rgba(255,255,255,.92);padding:5px 9px;border-radius:12px;font:12px sans-serif;color:#1E2A22}',
    '</style></head><body><div id="map"></div><div class="hint">Ketuk peta atau geser pin</div>',
    '<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js"></script>',
    '<script>',
    'var D=' + data + ';',
    'function send(o){var s=JSON.stringify(o);if(window.ReactNativeWebView){window.ReactNativeWebView.postMessage(s);}else if(window.parent!==window){window.parent.postMessage(s,"*");}}',
    'var map=L.map("map").setView([D.lat,D.lng],D.zoom);',
    'L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"&copy; OpenStreetMap"}).addTo(map);',
    'var icon=L.divIcon({html:"<div class=\\"pin\\"></div>",className:"",iconSize:[30,30],iconAnchor:[15,30]});',
    'var marker=null,circle=null;',
    'function place(la,lo,acc){',
    ' if(!marker){marker=L.marker([la,lo],{icon:icon,draggable:true}).addTo(map);',
    '  marker.on("dragend",function(){var p=marker.getLatLng();clearCircle();send({type:"pick",lat:p.lat,lng:p.lng});});}',
    ' else{marker.setLatLng([la,lo]);}',
    ' clearCircle();',
    ' if(acc&&acc>0){circle=L.circle([la,lo],{radius:acc,color:"#1E6FEB",weight:1,fillOpacity:0.12}).addTo(map);}',
    '}',
    'function clearCircle(){if(circle){map.removeLayer(circle);circle=null;}}',
    'if(D.hasPin){place(D.lat,D.lng,D.acc);}',
    'map.on("click",function(e){place(e.latlng.lat,e.latlng.lng,0);send({type:"pick",lat:e.latlng.lat,lng:e.latlng.lng});});',
    'window.moveTo=function(la,lo,acc,z){place(la,lo,acc);map.setView([la,lo],z||17);};',
    'window.addEventListener("message",function(e){var d=e.data;if(typeof d==="string"){try{d=JSON.parse(d);}catch(x){return;}}if(d&&d.type==="move"){window.moveTo(d.lat,d.lng,d.acc,d.zoom);}});',
    '</script></body></html>',
  ].join('\n');
}
