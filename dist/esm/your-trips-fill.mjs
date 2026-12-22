export const name="your-trips-fill";
export const id="dl_cf01b963d37cd669e627";
export const url=new URL("../icons/leisure/travel-hospitality/your-trips/your-trips-fill.svg?v=6ea9cde287f8c79a3574720dfd30141d40b8733fef890b3a0b0671c6e6fe2b6a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
