export const name="battery_change-fill";
export const id="dl_4d9efbfacc3bd7708406";
export const url=new URL("../icons/mobile/battery/battery_change/battery_change-fill.svg?v=f6f8037cbd1e8a427f567f26dad368c9c19ad0ca574260b30e1e5e4ef6bddde0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
