export const name="rebase-edit";
export const id="dl_7a1a37b53093cc5cde18";
export const url=new URL("../icons/development/code/rebase-edit/rebase-edit.svg?v=41c472095ab66cebb1df6e1f04abb0dcc898f5929ea12bac48e6e2c7e45d4ed8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
