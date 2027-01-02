export const name="colors-fill";
export const id="dl_786d1cf2ae59c163ce80";
export const url=new URL("../icons/drawing-design/color-effects/colors/colors-fill.svg?v=5283aa245b7e103b8e6634a2c04b5c24a98dae23de3ab6a3501f61ce7985f284",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
