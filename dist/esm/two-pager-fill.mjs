export const name="two-pager-fill";
export const id="dl_6973f4920812c9c5b0c3";
export const url=new URL("../icons/files-storage/documents-notes/two-pager/two-pager-fill.svg?v=3cb130d3c028bf7339040743c515558d4e061a08a8e814cbae803709475e7e9e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
