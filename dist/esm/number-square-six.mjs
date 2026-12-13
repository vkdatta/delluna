export const name="number-square-six";
export const id="dl_bc5d9bafc5a549abbdd7";
export const url=new URL("../icons/math/numbers/number-square-six/number-square-six.svg?v=399355510d3c5f9c73de54371e68b8de1497b7f5bd992994d98656dc97784736",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
