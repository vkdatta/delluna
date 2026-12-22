export const name="mouse-middle-click-bold";
export const id="dl_91865468954c4729a6c4";
export const url=new URL("../icons/devices/computers/mouse-middle-click/mouse-middle-click-bold.svg?v=aa2d081c63cac31b4d9b19ee9f50a66e528d73de9e023318873c00f5750d910b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
