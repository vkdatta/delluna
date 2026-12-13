export const name="square-star";
export const id="dl_da44615bf570494b89a9";
export const url=new URL("../icons/symbols/ratings-favorites/square-star/square-star.svg?v=526c42cdc4e2ec05fdf76c9041d76ad26a20f8a1b530315a2c5f98268aeafded",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
