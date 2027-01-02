export const name="arrow-back-2";
export const id="dl_128f9de8b43869c0a045";
export const url=new URL("../icons/arrows/straight/arrow-back-2/arrow-back-2.svg?v=47d2e0c4e3f543c7f2b937716d2b92f3f6d7af7785b12b56d17bda53515f0351",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
