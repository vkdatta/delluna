export const name="motion_mode-fill";
export const id="dl_3aad130d78f235420027";
export const url=new URL("../icons/ui/display-theme/motion_mode/motion_mode-fill.svg?v=f46f6e691a671206af63508aae6012cd4b21e8f41d4d1c97057bad2640ab1281",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
