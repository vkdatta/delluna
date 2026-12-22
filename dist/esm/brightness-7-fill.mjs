export const name="brightness-7-fill";
export const id="dl_12b736a04563381caa60";
export const url=new URL("../icons/ui/display-theme/brightness-7/brightness-7-fill.svg?v=3fcaba25f0bd35e535283b5a5687fd8f97193306fbc25735e8ff947adf606413",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
