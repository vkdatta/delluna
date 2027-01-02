export const name="soba-fill";
export const id="dl_67f4b9433ef4fa43c02d";
export const url=new URL("../icons/food-drink/food/soba/soba-fill.svg?v=86e6bf4cdda70478c75d06f3d5e65b50dbfbdbcf506f76198e13d01969eb4b3e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
