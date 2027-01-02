export const name="fork-spoon";
export const id="dl_917a9af6633833c3ee26";
export const url=new URL("../icons/development/version-control/fork-spoon/fork-spoon.svg?v=6ac2bfd0b13657f64a9eaf1ddb86de5e72147306be096134e66dd5e9b428da97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
