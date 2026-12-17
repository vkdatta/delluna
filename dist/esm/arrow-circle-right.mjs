export const name="arrow-circle-right";
export const id="dl_f5f264bf3b204270be38";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-right/arrow-circle-right.svg?v=70773b73aa84cd6fc3ab66b7a558a7b5e3d264865934729c98b3253c57a938fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
