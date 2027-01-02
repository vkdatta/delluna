export const name="app-badging-fill";
export const id="dl_06e7d2d2f53fe830818d";
export const url=new URL("../icons/mobile/apps/app-badging/app-badging-fill.svg?v=56bc66180bb39630ccff6f8189ac27742dc3388670f6f4911fe5159c049c4018",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
