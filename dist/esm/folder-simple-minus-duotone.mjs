export const name="folder-simple-minus-duotone";
export const id="dl_ce954ff8bd4c464bb007";
export const url=new URL("../icons/files-storage/folders/folder-simple-minus/folder-simple-minus-duotone.svg?v=519508093fc9aa3f12896534067fc8b36d154c9b62714dc439edfc0737793e68",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
