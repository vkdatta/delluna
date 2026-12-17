export const name="cursor-text-thin";
export const id="dl_753400251a7148518a94";
export const url=new URL("../icons/ui/cursors-pointers/cursor-text/cursor-text-thin.svg?v=2e5a0807fbb15c0a89c282bc527105792d4840d297607cd37b15b41a7b628955",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
