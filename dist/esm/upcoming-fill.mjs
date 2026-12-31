export const name="upcoming-fill";
export const id="dl_4908773293c45cc40c48";
export const url=new URL("../icons/time/calendar-events/upcoming/upcoming-fill.svg?v=99c3e3571b826b9b16d927c0e8ef5609a5beae226d9cdd8cb7754cc6db6d5e14",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
