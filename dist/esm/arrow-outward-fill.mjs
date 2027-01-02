export const name="arrow-outward-fill";
export const id="dl_0aede2e67f27c12d1a0d";
export const url=new URL("../icons/arrows/straight/arrow-outward/arrow-outward-fill.svg?v=12b4f6982d3a3ba9e6d86b9baf0ff232770f3150f86c29feea28dceae4571db6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
