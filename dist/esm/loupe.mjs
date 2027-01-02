export const name="loupe";
export const id="dl_cc73f88f7a3c9b751989";
export const url=new URL("../icons/ui/search-filter-sort/loupe/loupe.svg?v=84106c5a99aef9c2fd3efbc1c76dd5b5856821fb569e583d758781cb0927f4ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
