/* © 2026 JINDAM LANGUAGE LAB (WONJU) · 위도·경도 → 지도 자리와 직선거리. 도시를 몇 개 더해도 여기서 저절로 계산됨
 * 지도 바탕(data/map.js)과 같은 원뿔 정적도법: 기준 위도 25·47, 가운데 경도 104, 위도 36 */
(function(){
var R=Math.PI/180,s0=Math.sin(25*R),n=(s0+Math.sin(47*R))/2,c=1+s0*(2*n-s0),K=980;
function raw(lon,lat){var r=Math.sqrt(c-2*n*Math.sin(lat*R))/n,x=(lon-104)*R*n;return[r*Math.sin(x),-r*Math.cos(x)]}
var o=raw(104,36);
window.GEO=function(lon,lat){var p=raw(lon,lat);return[+(580+K*p[0]).toFixed(1),+(550-K*(p[1]-o[1])).toFixed(1)]};
var LL={home:[116.4,39.9]},M=window.CMAP;M.city={home:GEO(116.4,39.9)};
window.CITIES.forEach(function(t){LL[t.id]=[t.lon,t.lat];M.city[t.id]=GEO(t.lon,t.lat)});
window.kmOf=function(a,b){if(a===b)return 0;a=LL[a];b=LL[b];var f=a[1]*R,g=b[1]*R,h=Math.pow(Math.sin((g-f)/2),2)+Math.cos(f)*Math.cos(g)*Math.pow(Math.sin((b[0]-a[0])*R/2),2);return Math.round(2*6371*Math.asin(Math.sqrt(h)))};
})();
