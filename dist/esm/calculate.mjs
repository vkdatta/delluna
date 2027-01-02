export const name="calculate";
export const id="dl_5062cdd38577f60b61e3";
export const url=new URL("../icons/math/operators/calculate/calculate.svg?v=041ccd893f2b0ab759bb37781ed66334f98283d750488c84555f840111117509",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
