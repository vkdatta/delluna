export const name="list-restart";
export const id="dl_91197a3949e24a99b713";
export const url=new URL("../icons/text-editing/lists/list-restart/list-restart.svg?v=550df82ebbb6d9a3e93aad59fa18fa673d7af05944afdf84f172b28485a96bed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
