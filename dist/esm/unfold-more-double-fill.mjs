export const name="unfold-more-double-fill";
export const id="dl_cfa208ba9c72913e0e9e";
export const url=new URL("../icons/arrows/expand-collapse/unfold-more-double/unfold-more-double-fill.svg?v=fdbcf6bcdb9fb2a40e508eb3c244b36f10fd184cb6655f234458a1baa9b1825e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
