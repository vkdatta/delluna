export const name="mode-cool-fill";
export const id="dl_23fb85997b1c3bc0ec88";
export const url=new URL("../icons/smart-home/climate-hvac/mode-cool/mode-cool-fill.svg?v=860ba3b1545c9050039bc7c8aa46a8a5c8e9977405fd16f32c25d1c2a0b80800",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
