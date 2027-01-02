export const name="microwave-fill";
export const id="dl_48c165fdd3b14231e1a5";
export const url=new URL("../icons/smart-home/appliances-kitchen/microwave/microwave-fill.svg?v=543064f69d14a662a090d25d29202bacad7e07432b16bdafff267e739b1e9b0b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
