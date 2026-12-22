export const name="mouse-left-click-light";
export const id="dl_3d7d99b303f8460e833d";
export const url=new URL("../icons/devices/computers/mouse-left-click/mouse-left-click-light.svg?v=4a9e242ab1de30a19934960ce1c13a5d428d4ee4ab0e2b50d11d9258778645ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
