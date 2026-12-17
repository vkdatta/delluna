export const name="wifi-add-bold";
export const id="dl_3f6216cd5ec34107bec9";
export const url=new URL("../icons/wifi-icons/wifi-add/wifi-add-bold.svg?v=693a5e26592b84f7c71071d3844db8cc5dcc501b5ad13e3145fc87796710bbc6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
