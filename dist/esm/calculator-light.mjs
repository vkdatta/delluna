export const name="calculator-light";
export const id="dl_f85ec27f37d04c3192f8";
export const url=new URL("../icons/math/operators/calculator/calculator-light.svg?v=7d85572f4b978ebe63a029caf46adf4f6c675db03a72746c2e51d900b8d7631b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
