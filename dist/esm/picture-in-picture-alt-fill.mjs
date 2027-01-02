export const name="picture-in-picture-alt-fill";
export const id="dl_7d2d482910a0f8a42b6b";
export const url=new URL("../icons/media/images-gallery/picture-in-picture-alt/picture-in-picture-alt-fill.svg?v=490bbb2757b77a18a73ce8ad9d81aa6eba40cb3b46f18da1614391a70e40763c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
