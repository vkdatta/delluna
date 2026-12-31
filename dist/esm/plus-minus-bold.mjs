export const name="plus-minus-bold";
export const id="dl_034fc2afa0eb49448413";
export const url=new URL("../icons/math/operators/plus-minus/plus-minus-bold.svg?v=4e39dbcf5574de73038279b86830894857de6fb96783a45ea6e7764af51b7644",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
