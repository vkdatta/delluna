export const name="add-bold";
export const id="dl_756b96fae75643139b31";
export const url=new URL("../icons/math/operators/add/add-bold.svg?v=a0ac1d560e355cd3ce0d217f6be4063246bbadddb68883dd4c961e4ca7c78553",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
