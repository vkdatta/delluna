export const name="rotate-ccw-key";
export const id="dl_1f53a9bddbbe4efa9f78";
export const url=new URL("../icons/arrows/swap-sync/rotate-ccw-key/rotate-ccw-key.svg?v=cb3a8d088c726057099c58350e3c1f592ad00f2d283b9b916516892edf186b91",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
