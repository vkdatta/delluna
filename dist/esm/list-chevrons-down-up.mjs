export const name="list-chevrons-down-up";
export const id="dl_8c3f5a31b788449aa28e";
export const url=new URL("../icons/text-editing/lists/list-chevrons-down-up/list-chevrons-down-up.svg?v=34bc8ae191a1ce7de9e116ec0dc8ef9bf3e7d17e4c7b1f2f580fce8fc6344852",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
