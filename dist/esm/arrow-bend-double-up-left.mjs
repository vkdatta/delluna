export const name="arrow-bend-double-up-left";
export const id="dl_ebc143a812274120a666";
export const url=new URL("../icons/arrows/straight/arrow-bend-double-up-left/arrow-bend-double-up-left.svg?v=5d4fa79e340df1526583ac0248e3176a0de1a898301f8567b90e8910d690248f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
