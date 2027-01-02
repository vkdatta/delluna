export const name="swapSaved";
export const id="dl_7179b66d249c52f9c867";
export const url=new URL("../icons/ui/actions/swapSaved/swapSaved.svg?v=ce77f33114ead68d41981d6e383afbf02f8137973afd54ce2d110060a2d06366",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
