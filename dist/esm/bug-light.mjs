export const name="bug-light";
export const id="dl_99e79f692dcb4860b5af";
export const url=new URL("../icons/bug-folder-icons/bug/bug-light.svg?v=c17898a68e1ff0d9c8d7541a4b3f2a23614f7507a035d14b26e5f0c631781605",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
