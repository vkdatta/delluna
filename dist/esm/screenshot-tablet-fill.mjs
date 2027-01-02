export const name="screenshot-tablet-fill";
export const id="dl_4d08d405c41cfd5d8e39";
export const url=new URL("../icons/mobile/screen-display/screenshot-tablet/screenshot-tablet-fill.svg?v=17b59d8a45f3424d81b53ce494f79c19e6e9fb0879d959248b72e5a7de833ea6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
