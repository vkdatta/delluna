export const name="cleaning-services-fill";
export const id="dl_32562e52c795c2b1c351";
export const url=new URL("../icons/smart-home/appliances-kitchen/cleaning-services/cleaning-services-fill.svg?v=87410acb431b811df5d279f2d2c689fe493e9ae6ad5ce9d400af8c3db9cdedb1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
