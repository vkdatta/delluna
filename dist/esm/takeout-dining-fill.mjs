export const name="takeout-dining-fill";
export const id="dl_5476778b8097b69b87ed";
export const url=new URL("../icons/food-drink/food/takeout-dining/takeout-dining-fill.svg?v=bc2d5ab0c7534103718da3f61c48d72fc7754f4a2965ef5927bf0dd6deb20ae5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
