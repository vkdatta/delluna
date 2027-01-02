export const name="touch-app-fill";
export const id="dl_f869425f0e49898a3ae6";
export const url=new URL("../icons/mobile/gestures-sensors/touch-app/touch-app-fill.svg?v=13f3d2089aa039f2d784d8c1d4f75b7a0df12f5b3b69a8d6d8a8c0a15bd925ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
