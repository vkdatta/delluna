export const name="conversion-path";
export const id="dl_ff45808b83cd4181652a";
export const url=new URL("../icons/shapes/geometry-vector/conversion-path/conversion-path.svg?v=00d2a6ce2c1905f22b0d6908a67400c385a6f2ae7c66d329ec1eb0695d550360",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
