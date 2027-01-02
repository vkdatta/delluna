export const name="screen-rotation-alt-fill";
export const id="dl_c7d557116a07fdae847f";
export const url=new URL("../icons/mobile/screen-display/screen-rotation-alt/screen-rotation-alt-fill.svg?v=3e711b429fbb4c0696e0aeb97a6a39e5874ef077ec157a49d4cd14fe7a0fc897",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
