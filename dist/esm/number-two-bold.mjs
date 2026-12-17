export const name="number-two-bold";
export const id="dl_2c50277723e943f6b5ad";
export const url=new URL("../icons/math/numbers/number-two/number-two-bold.svg?v=c3f4782622a728c80cbd7f934c8b3173f249a4ee8309791f7d70b955efed28fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
