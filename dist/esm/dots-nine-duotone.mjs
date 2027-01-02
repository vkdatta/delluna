export const name="dots-nine-duotone";
export const id="dl_06df531f554749598e52";
export const url=new URL("../icons/ui/menus-navigation/dots-nine/dots-nine-duotone.svg?v=75405f1e6e20ff70561886796b17fb8ddda521dffb777fe4d8a7592f04048c2f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
