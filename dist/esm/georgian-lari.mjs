export const name="georgian-lari";
export const id="dl_2634d65e5d63416a96eb";
export const url=new URL("../icons/finance-commerce/money-currency/georgian-lari/georgian-lari.svg?v=99097c9c751949c37eb4196f71874847a1f68181978f85c4777b12779b958e92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
