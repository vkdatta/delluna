export const name="beer-stein-fill";
export const id="dl_8a7fa307ea6a48bea322";
export const url=new URL("../icons/food-drink/drinks/beer-stein/beer-stein-fill.svg?v=ae92cca3699c51349f5f9a9412b46b5b2f3000291f52a7bf9469e442010f6442",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
