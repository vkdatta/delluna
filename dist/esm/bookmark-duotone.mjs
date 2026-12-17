export const name="bookmark-duotone";
export const id="dl_f919adc4cabd4a50a739";
export const url=new URL("../icons/symbols/ratings-favorites/bookmark/bookmark-duotone.svg?v=219bca68fd8a3742ac9ab92586d0ec86ef61516dc1beb7a50361adf80f609e8f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
