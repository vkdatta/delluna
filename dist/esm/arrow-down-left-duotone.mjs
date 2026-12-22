export const name="arrow-down-left-duotone";
export const id="dl_1d545367ac1c48b99e2d";
export const url=new URL("../icons/arrows/straight/arrow-down-left/arrow-down-left-duotone.svg?v=d8880f1fff9f25816b8cf2c591ae04947a49f8fd2879d78e0749b4f139b7d466",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
