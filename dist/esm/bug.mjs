export const name="bug";
export const id="dl_bc6eeccfcd784b6283fa";
export const url=new URL("../icons/development/code/bug/bug.svg?v=20271ea348cef8b9eebc4e97040ed30ba95724e7b68fd9a00159f074f89cd00c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
