export const name="wallpaper-fill";
export const id="dl_9cfb96804e1c6ba4979b";
export const url=new URL("../icons/mobile/screen-display/wallpaper/wallpaper-fill.svg?v=8055d431dd6d3db2fba6f0399179f213b489b7520200197744b0005af10c362c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
