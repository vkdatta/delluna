export const name="code-duotone";
export const id="dl_96c98ec5352e4f42ac94";
export const url=new URL("../icons/development/code/code/code-duotone.svg?v=bafb91fe5a241756d0102490d48d7146c74e81831414a6f6d3792835c5f65ed1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
