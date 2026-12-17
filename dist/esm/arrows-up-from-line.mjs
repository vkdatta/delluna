export const name="arrows-up-from-line";
export const id="dl_ddebd07e96054c65b7ce";
export const url=new URL("../icons/arrows/swap-sync/arrows-up-from-line/arrows-up-from-line.svg?v=aeffe4de22d0f11db6fdbe789ee20c49ae057d3dedd4cc841fbf0a3eb1bd18b6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
