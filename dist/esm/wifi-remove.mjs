export const name="wifi-remove";
export const id="dl_fbca67927a5f44789ea6";
export const url=new URL("../icons/wifi-icons/wifi-remove/wifi-remove.svg?v=1dd7ecaf15f17c33bea6879a9e4f844b98b884ff03c0041817949086307c5ee4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
