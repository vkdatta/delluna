export const name="toggles";
export const id="dl_41120482966d7fafe365";
export const url=new URL("../icons/ui/layout-panels/toggles/toggles.svg?v=6848f91a84ab2b401880174d486ff5d5b55c3e41d495b042147f143ec4cdce47",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
