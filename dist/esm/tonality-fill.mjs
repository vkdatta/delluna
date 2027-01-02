export const name="tonality-fill";
export const id="dl_f7e505c87cfb110b0013";
export const url=new URL("../icons/media/image-editing/tonality/tonality-fill.svg?v=47ffd2bec4e0358eb5a65cbb3786794c86fe67ef1758abb8632fb0aa56949753",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
