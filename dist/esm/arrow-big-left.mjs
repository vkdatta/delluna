export const name="arrow-big-left";
export const id="dl_b0cbcdcc1f6447e6a26c";
export const url=new URL("../icons/arrows/block-arrows/arrow-big-left/arrow-big-left.svg?v=c80e4f80a2be1cfc4501f672c8c67684858f8d44881a004f4a5d1c3dfa9b73c8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
