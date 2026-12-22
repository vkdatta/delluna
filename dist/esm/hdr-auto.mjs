export const name="hdr-auto";
export const id="dl_aee8857c785cb6910c56";
export const url=new URL("../icons/media/image-editing/hdr-auto/hdr-auto.svg?v=966d0111aed19ba0386caebdd7c264d47f1adfaf10673049af79217a29592b75",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
