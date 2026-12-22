export const name="rotate-left-fill";
export const id="dl_1d55ebcbdbb0e2b4a402";
export const url=new URL("../icons/arrows/swap-sync/rotate-left/rotate-left-fill.svg?v=4d6f9650edca64aa7bb8acc887156a0132f5bd4cbc3e2700f1a5546fcdd0f2ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
