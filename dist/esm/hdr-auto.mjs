export const name="hdr-auto";
export const id="dl_aee8857c785cb6910c56";
export const url=new URL("../icons/media/image-editing/hdr-auto/hdr-auto.svg?v=117852c889965101036c3a652b64395b99a20e87d08a35a5f0e11dd6a87e6ada",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
