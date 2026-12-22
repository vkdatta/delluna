export const name="1k-plus-fill";
export const id="dl_0879934bbe1e8477fb2b";
export const url=new URL("../icons/media/video-resolution/1k-plus/1k-plus-fill.svg?v=59833aa7dcbcf6cc831dc86e9366899dfc8de53f18a8085d4c5521debfdad307",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
