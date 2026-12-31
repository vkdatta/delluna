export const name="images-duotone";
export const id="dl_c2019d11c7ab429e9976";
export const url=new URL("../icons/media/images-gallery/images/images-duotone.svg?v=ac0a3a8fa6c9d3bfb7aeb003891940e498a49d34fa50878779ada3363d1593c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
