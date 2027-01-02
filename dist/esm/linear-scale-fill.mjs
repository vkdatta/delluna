export const name="linear-scale-fill";
export const id="dl_cacc222a5df580329e0b";
export const url=new URL("../icons/ui/selection-controls/linear-scale/linear-scale-fill.svg?v=0f87f1da45ca6139463cb1537601be851c2ae20a69fbef3b0e0a1f65a854f70c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
