export const name="bug-duotone";
export const id="dl_0768483c9c6040c2b99f";
export const url=new URL("../icons/bug-folder-icons/bug/bug-duotone.svg?v=22e657312062b0a0ffbe56bf386b0c75024f44b2a00ebf95a9ecacf4637aa2c6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
