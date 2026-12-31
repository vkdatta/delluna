export const name="checkerboard-duotone";
export const id="dl_0db7d1788fc747a8ab72";
export const url=new URL("../icons/shapes/lines-dots-patterns/checkerboard/checkerboard-duotone.svg?v=5788b4ed8360288dd01355ccbfca9b58569f117ad1383f511567e94e6a1d432b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
