export const name="images-square-light";
export const id="dl_8eea943fb0eb4bee8ae9";
export const url=new URL("../icons/media/images-gallery/images-square/images-square-light.svg?v=51f2bad6a4a8d532c142952c6492a611f0d979f6f7d9771cda97ad825c09fc4d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
