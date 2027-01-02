export const name="transform-fill";
export const id="dl_d7239388faafbdcb246b";
export const url=new URL("../icons/drawing-design/color-effects/transform/transform-fill.svg?v=9b1204f45fd0f7caa68b13e1ed927f3c88cae147bf7c6f7028ed4abfde65507e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
