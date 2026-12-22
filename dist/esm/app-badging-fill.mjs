export const name="app-badging-fill";
export const id="dl_06e7d2d2f53fe830818d";
export const url=new URL("../icons/mobile/apps/app-badging/app-badging-fill.svg?v=2d1a88599a73a3f619659aa97ae68bbd9ea5177df76d97faad8598bfb6161b77",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
