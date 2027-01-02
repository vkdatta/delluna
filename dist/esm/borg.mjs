export const name="borg";
export const id="dl_2265dc11812527838d6e";
export const url=new URL("../icons/misc/other/borg/borg.svg?v=b67614451945c1b1270f8fd700e73c59c141985007f5e36db6425e780aa10fa3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
