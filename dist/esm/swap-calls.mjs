export const name="swap-calls";
export const id="dl_5ea6db63df20b6cc624a";
export const url=new URL("../icons/arrows/swap-sync/swap-calls/swap-calls.svg?v=2a58b7b369b9039782fcaabb57645a395cbc4beca338521f34577e21b7119667",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
