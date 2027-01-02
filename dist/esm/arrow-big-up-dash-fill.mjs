export const name="arrow-big-up-dash-fill";
export const id="dl_44a2dd31b17a4a03827d";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-up-dash/arrow-big-up-dash-fill.svg?v=abf8bb6126016d6df1257a5a7c10ed054fdd4753bcf830eee8e52501ddf13a41",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
