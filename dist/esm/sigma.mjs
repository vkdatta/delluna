export const name="sigma";
export const id="dl_95ca081f2ecb4013a830";
export const url=new URL("../icons/math/operators/sigma/sigma.svg?v=4beed12719f75011111a4c8081f9055561680e5514e2cb33c5e8fd1841383153",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
