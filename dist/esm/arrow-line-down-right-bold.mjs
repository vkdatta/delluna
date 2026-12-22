export const name="arrow-line-down-right-bold";
export const id="dl_072f0552618e431c9e4c";
export const url=new URL("../icons/arrows/straight/arrow-line-down-right/arrow-line-down-right-bold.svg?v=2d96114aee21f9b2ea9ced5f32ea3abed6894bf1c9f51efb892de29662e644ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
