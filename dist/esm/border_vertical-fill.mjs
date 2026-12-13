export const name="border_vertical-fill";
export const id="dl_835e49e09f042572c3e7";
export const url=new URL("../icons/text-editing/tables/border_vertical/border_vertical-fill.svg?v=c4a91d53e1efcebf93453857228c91448f5d192ea7a0f1d2a129c193423ad0bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
