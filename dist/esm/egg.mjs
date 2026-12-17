export const name="egg";
export const id="dl_e855aab83d554052aee7";
export const url=new URL("../icons/food-drink/food/egg/egg.svg?v=83e416c73268ae2fa0fb5fe7bf4db546c766a9d30833dbb4401e6bdaa26728c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
