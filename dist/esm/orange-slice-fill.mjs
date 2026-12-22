export const name="orange-slice-fill";
export const id="dl_73d9b0db48d94f55a77b";
export const url=new URL("../icons/food-drink/food/orange-slice/orange-slice-fill.svg?v=ced4b3ae166527d71a7fd394378d74498b3fd81b80e5c5a26171586b8162d44f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
