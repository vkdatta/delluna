export const name="tree-pine";
export const id="dl_f8909ef3b4f240fabf58";
export const url=new URL("../icons/nature/plants-trees/tree-pine/tree-pine.svg?v=5ccfca47512c091b2e214e0bdf47f01e410b105ddf6d68fee90cde0b38fa62dc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
