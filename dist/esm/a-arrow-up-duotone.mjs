export const name="a-arrow-up-duotone";
export const id="dl_7a1c8a8e775640e7b12d";
export const url=new URL("../icons/arrows/straight/a-arrow-up/a-arrow-up-duotone.svg?v=99cf339409982557f817cff80534f6bff57a02e0bec30949d2485a362dbdad3d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
