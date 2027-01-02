export const name="grocery";
export const id="dl_48ca6da20ef76db560d5";
export const url=new URL("../icons/food-drink/food/grocery/grocery.svg?v=24c9d35515f05f0265949b2564baed0dc6cd612924f44551576e04b65c89abbd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
