export const name="copy-fill";
export const id="dl_f169698966cd433c88d0";
export const url=new URL("../icons/ui/actions/copy/copy-fill.svg?v=eac5e853ad04f714e8d7f74932b62a6227d0853c9f31550e006c9b20f469172f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
