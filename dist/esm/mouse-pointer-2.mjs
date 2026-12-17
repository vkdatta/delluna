export const name="mouse-pointer-2";
export const id="dl_91e99d22e91c44979d04";
export const url=new URL("../icons/devices/computers/mouse-pointer-2/mouse-pointer-2.svg?v=3a7f404b5ab4db65b3e4e51772ff2f36e4182f4263498e84167b7a1f4fcfdba3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
