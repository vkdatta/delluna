export const name="pin_history-fill";
export const id="dl_e1ac3004b46748878858";
export const url=new URL("../icons/maps-places/locations-pins/pin_history/pin_history-fill.svg?v=7644376d1c071df79858487ed69728af629aa22a93c484ce40396f3c5c7157d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
