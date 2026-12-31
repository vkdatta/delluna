export const name="gender-male-duotone";
export const id="dl_ee92106c804d46539df8";
export const url=new URL("../icons/people/body-demographics/gender-male/gender-male-duotone.svg?v=22d06ce33c6a840dcc5b14ab57c1205e084cb2b53060912540e714e3c5df8a84",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
