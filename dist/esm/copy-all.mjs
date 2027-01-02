export const name="copy-all";
export const id="dl_4c9686f0d01aff37e76d";
export const url=new URL("../icons/ui/actions/copy-all/copy-all.svg?v=af2e0afd02c12b02aa3c194eb4eb9a141ee08c23b92cb54c55c64d7e6e7dc0ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
