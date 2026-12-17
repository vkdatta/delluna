export const name="cake";
export const id="dl_4953a25b994a44828324";
export const url=new URL("../icons/food-drink/food/cake/cake.svg?v=5c12e7fc404ff400d1e1c9d8bc65df7468f712e1ab036ebe9b3f92c33e621061",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
