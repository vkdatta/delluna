export const name="arrow-bend-down-right-duotone";
export const id="dl_aa85fdda2eb04401ad97";
export const url=new URL("../icons/arrows/straight/arrow-bend-down-right/arrow-bend-down-right-duotone.svg?v=800534ab4261def88ee69f6d0cb4d2bcf4141616c6f814b752891e8426b7c901",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
