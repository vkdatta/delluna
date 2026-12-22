export const name="pint-glass-fill";
export const id="dl_c559ad292b1c4cc49b4c";
export const url=new URL("../icons/food-drink/drinks/pint-glass/pint-glass-fill.svg?v=3c973bf6edb7144af051538a5afbbbc6f9f96add65425fe7f64b10b1b6a3fc49",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
