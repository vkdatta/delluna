export const name="line_start_square-fill";
export const id="dl_a4ff236fe40207ab66ff";
export const url=new URL("../icons/shapes/lines-dots-patterns/line_start_square/line_start_square-fill.svg?v=fc705ec12b4e7c1879c535c45af4300a1cb8d11386d78a451f8425164e67cca3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
