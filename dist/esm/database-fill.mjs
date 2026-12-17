export const name="database-fill";
export const id="dl_22af0dddb2ad4a4c9a43";
export const url=new URL("../icons/files-storage/databases-drives/database/database-fill.svg?v=4d58652b0dd16a1c6de08174c3ec6617da5d90dd2fa4d5f0147bfa44722fa5ec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
