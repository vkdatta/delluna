export const name="fan-focus-fill";
export const id="dl_c4b3ab0bb89ff42432bc";
export const url=new URL("../icons/smart-home/climate-hvac/fan-focus/fan-focus-fill.svg?v=cd77dab1c2c1edc7eeeca1b7ed22131908e40cc2d369cc92c87a72819a19e31e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
