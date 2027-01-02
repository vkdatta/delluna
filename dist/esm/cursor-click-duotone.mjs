export const name="cursor-click-duotone";
export const id="dl_2360548192c14abea3dc";
export const url=new URL("../icons/ui/cursors-pointers/cursor-click/cursor-click-duotone.svg?v=727b20e4f7096d9544d96701ee1e78da2f8ddc7b1906c1afb78c4b07ceadeee7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
