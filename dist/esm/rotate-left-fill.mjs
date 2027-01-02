export const name="rotate-left-fill";
export const id="dl_1d55ebcbdbb0e2b4a402";
export const url=new URL("../icons/arrows/swap-sync/rotate-left/rotate-left-fill.svg?v=90ef5c8b581c570c80d8e498f7345bef4f4f9aea7494707c5ea9a78c1e733b57",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
