export const name="aod-watch";
export const id="dl_803fc850c7a6f353f675";
export const url=new URL("../icons/devices/tablets-wearables/aod-watch/aod-watch.svg?v=fc7502108af6e7c646716201ddd41f1061506640cf8ef7ccf5aa69dec4d47f80",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
