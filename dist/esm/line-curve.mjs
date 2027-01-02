export const name="line-curve";
export const id="dl_dfadc3d3fc70645d1182";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-curve/line-curve.svg?v=adeb62a9d49e257b46f1724dc9e4896d2462f3217709637503546ea50b237974",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
