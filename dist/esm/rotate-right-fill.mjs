export const name="rotate-right-fill";
export const id="dl_2946c80bccc92e685abc";
export const url=new URL("../icons/arrows/swap-sync/rotate-right/rotate-right-fill.svg?v=c80f3aacfb29fc47d2be5bf57f8c399345a738941a95c9a3ca083445289d1a26",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
