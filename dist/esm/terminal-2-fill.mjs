export const name="terminal-2-fill";
export const id="dl_1c71a357531a3ddbce9a";
export const url=new URL("../icons/development/code/terminal-2/terminal-2-fill.svg?v=f86047444433581d7c905aa8a28ac9abd407a9f9f18c28d5096cd631765baa4b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
