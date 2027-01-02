export const name="bank-duotone";
export const id="dl_8dfd66391fea47b6b8cf";
export const url=new URL("../icons/maps-places/buildings/bank/bank-duotone.svg?v=5dffd93d7fcc81e6faed6f69b327506418af5b39aa3c6baa59fbe5afe25804ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
