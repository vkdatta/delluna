export const name="highlight-fill";
export const id="dl_d3d9d26f27f859ddc5ec";
export const url=new URL("../icons/text-editing/formatting/highlight/highlight-fill.svg?v=12924d405e6e112c98340a4eb3e5fd3e9dc68bcd8756e36a96343957c483bf8a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
