export const name="arrows-merge-thin";
export const id="dl_b34d7dcbba7549ea9696";
export const url=new URL("../icons/arrows/swap-sync/arrows-merge/arrows-merge-thin.svg?v=459214829f453b2165cd807db86f31ca1230c762e7c2ccddc3a5788913e58a36",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
