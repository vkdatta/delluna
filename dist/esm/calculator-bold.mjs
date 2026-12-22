export const name="calculator-bold";
export const id="dl_67d9b62580be412fa266";
export const url=new URL("../icons/math/operators/calculator/calculator-bold.svg?v=5f83a72a6a1658d52a01fd1e1d3563010eca77e458ca91be38f22d9836c15f3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
