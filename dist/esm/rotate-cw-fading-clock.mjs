export const name="rotate-cw-fading-clock";
export const id="dl_ab26aead018649e9b04f";
export const url=new URL("../icons/arrows/swap-sync/rotate-cw-fading-clock/rotate-cw-fading-clock.svg?v=0bdceb0c35b96b15f4b95a2919bfe7d58c3a1d4b160949280f8437f7ef9f96ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
