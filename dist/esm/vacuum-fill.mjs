export const name="vacuum-fill";
export const id="dl_aa048623a4d2db818fd1";
export const url=new URL("../icons/smart-home/appliances-kitchen/vacuum/vacuum-fill.svg?v=e4699eb1b1bd1394a024e673e2a341fe3ab961af787fc9774b61b918f1103171",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
