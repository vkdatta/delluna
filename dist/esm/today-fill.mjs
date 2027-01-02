export const name="today-fill";
export const id="dl_c0fdecc9b2952a11e4b1";
export const url=new URL("../icons/time/calendar-events/today/today-fill.svg?v=b9a3eab4433a672501db0aa353f3f2038bc2e168308c9e40b1f63a11a235e142",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
