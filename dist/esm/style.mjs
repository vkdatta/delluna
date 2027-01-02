export const name="style";
export const id="dl_b8f39f4efbda6008e220";
export const url=new URL("../icons/drawing-design/color-effects/style/style.svg?v=8d0c8fd52842acd65737002749954364c968115747f4486dfab0b22f952d2853",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
