export const name="camping-fill";
export const id="dl_ff0bfdf84b9bf1cf03e4";
export const url=new URL("../icons/leisure/travel-hospitality/camping/camping-fill.svg?v=e3164a672a465d1fe354ed3a62f94769a7c051c167d8b20446bc837379890950",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
