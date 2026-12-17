export const name="wifi-add-light";
export const id="dl_1dc878646c4d4350b90c";
export const url=new URL("../icons/wifi-icons/wifi-add/wifi-add-light.svg?v=e186fb73328565746a28cfb50ab050f46183128638802f4f541751c51fe10c3e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
