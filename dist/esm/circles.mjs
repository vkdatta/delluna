export const name="circles";
export const id="dl_1474dd408ea123b63403";
export const url=new URL("../icons/shapes/basic-shapes/circles/circles.svg?v=9d2da96d642f6ee63378cfb64ac076108228f3084fbb84b62f69d6d047d3adb6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
