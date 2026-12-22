export const name="femur-alt-fill";
export const id="dl_9da6fd723a70603416b4";
export const url=new URL("../icons/health-medical/anatomy-specialties/femur-alt/femur-alt-fill.svg?v=afd26f9592e99befe0d4f7ca5cced1e15092bdac6f4eeb9ca967e072fe2686b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
