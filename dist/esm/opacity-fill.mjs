export const name="opacity-fill";
export const id="dl_6838ab02dadbf79ced7d";
export const url=new URL("../icons/drawing-design/color-effects/opacity/opacity-fill.svg?v=f64422e0936da630d435b640b736359c5cdbb24504b2647f9bcccb66ef9bde3d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
