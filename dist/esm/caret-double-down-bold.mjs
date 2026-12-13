export const name="caret-double-down-bold";
export const id="dl_406c27b0313148d5a3d5";
export const url=new URL("../icons/arrows/chevrons-carets/caret-double-down/caret-double-down-bold.svg?v=efb7e08715a3b04c820f039877007ac564fb0c6745d84ffff19f4d5138fde4e2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
