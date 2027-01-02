export const name="details-fill";
export const id="dl_c06d5ed10efafab15969";
export const url=new URL("../icons/text-editing/headings-fonts/details/details-fill.svg?v=93d2ee0331018fe96072925d32c6b1f10c210f9b62dbf5eaaf6f9490a8e6720d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
