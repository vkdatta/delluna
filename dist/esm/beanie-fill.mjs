export const name="beanie-fill";
export const id="dl_194e56ebf2f04cc0bf8a";
export const url=new URL("../icons/leisure/fashion/beanie/beanie-fill.svg?v=1f51ede6503e15beef6d7f4be12f0fb8799afabb0e0aa2e8565cfb10d9ca1410",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
