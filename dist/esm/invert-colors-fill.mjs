export const name="invert-colors-fill";
export const id="dl_cb760d36f0b5d82b3004";
export const url=new URL("../icons/drawing-design/color-effects/invert-colors/invert-colors-fill.svg?v=631fd8ca96d9f2c7d696cdb63a68428eae360f706c32cf356e59c4fdf5af178a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
