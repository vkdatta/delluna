export const name="align-left-fill";
export const id="dl_e456f98b8c964c51bbdb";
export const url=new URL("../icons/ui/alignment-distribution/align-left/align-left-fill.svg?v=704fc89bcaebb23f08b74b65cbb14b2c00d3a1f9409bc8f4790560f555afc65a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
