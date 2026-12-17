export const name="list-magnifying-glass-light";
export const id="dl_a9a366949b024b08941d";
export const url=new URL("../icons/text-editing/lists/list-magnifying-glass/list-magnifying-glass-light.svg?v=877d6a5bf7879d1e15aaedd3fb10da7fc74f7c2868e76cebb82165fc736ca14c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
