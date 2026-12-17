export const name="crosshair-fill";
export const id="dl_540fc7fa8e2941ae9a2b";
export const url=new URL("../icons/maps-places/locations-pins/crosshair/crosshair-fill.svg?v=27084169d0c34bc4d1365e2867a76112062f5164fd58378ff39006212eabe8a6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
