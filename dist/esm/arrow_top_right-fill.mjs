export const name="arrow_top_right-fill";
export const id="dl_b2e677a4662ce83d31eb";
export const url=new URL("../icons/arrows/straight/arrow_top_right/arrow_top_right-fill.svg?v=f15d3d885f0e6778860322118b755abbd3b632ff41da5f6fba8ebd5d16fb5e37",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
