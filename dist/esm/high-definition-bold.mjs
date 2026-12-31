export const name="high-definition-bold";
export const id="dl_4f3ae9328a024202aab2";
export const url=new URL("../icons/media/video-resolution/high-definition/high-definition-bold.svg?v=ccb810acf9da367b3d53e24acef0a14fdf95e27573c541fc617fc4e160618475",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
