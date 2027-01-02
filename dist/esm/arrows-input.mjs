export const name="arrows-input";
export const id="dl_113fb88f329fe43430a6";
export const url=new URL("../icons/arrows/swap-sync/arrows-input/arrows-input.svg?v=d7ee496d13cdfa6c1a575ef73fac3e79bc101e69038eb1ebb3c45f2126bc0c89",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
