export const name="ripples";
export const id="dl_c39f7d0dbeac7237bb79";
export const url=new URL("../icons/shapes/basic-shapes/ripples/ripples.svg?v=037e963d8471f4480d252e218c0665091c5610ccc1037137d4adb2706a0a37f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
