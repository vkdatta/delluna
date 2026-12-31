export const name="dishwasher-fill";
export const id="dl_7b57af526ef1be34a8a4";
export const url=new URL("../icons/smart-home/appliances-kitchen/dishwasher/dishwasher-fill.svg?v=046054a6c1a1871264f1e9e093ac4c9d6bc1c493a7e695da17d5c578a2ba3488",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
