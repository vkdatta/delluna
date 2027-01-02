export const name="wallpaper-slideshow-fill";
export const id="dl_3a384958e8d5ebee9945";
export const url=new URL("../icons/mobile/screen-display/wallpaper-slideshow/wallpaper-slideshow-fill.svg?v=2cadfc704fa7804342183d5c28bf103a8812171d568f591e5acb00993f8b6567",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
