export const name="motorcycle-fill";
export const id="dl_4455835b95db4e8db361";
export const url=new URL("../icons/transport/cars-road/motorcycle/motorcycle-fill.svg?v=11b0e9d1967a0d12101bf3384975f16ed4174b381c32e001bc71f1d8398b74a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
