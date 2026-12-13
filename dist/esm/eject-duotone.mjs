export const name="eject-duotone";
export const id="dl_cce11df114754e99ad2a";
export const url=new URL("../icons/media/playback-controls/eject/eject-duotone.svg?v=aa8884990159f6a60d8d31b3274a5320261a17028d10894ee21f575a34cc6372",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
