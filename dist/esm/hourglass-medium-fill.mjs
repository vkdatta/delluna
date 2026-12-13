export const name="hourglass-medium-fill";
export const id="dl_d514f55a5f3645fa8a95";
export const url=new URL("../icons/time/clocks-timers/hourglass-medium/hourglass-medium-fill.svg?v=f0e9976711b3f3dab7e89cf0836c5731b182aee94c677d59ed5e03dcbd950103",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
