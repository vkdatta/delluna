export const name="kid-star";
export const id="dl_373193ab4abe3b49e826";
export const url=new URL("../icons/symbols/ratings-favorites/kid-star/kid-star.svg?v=920e07cca920ef64319470f96371cc5c49f5f80a610867368cd038e86f8433c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
