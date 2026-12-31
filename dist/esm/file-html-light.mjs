export const name="file-html-light";
export const id="dl_950b4d9cd31d4bf687fb";
export const url=new URL("../icons/files-storage/files/file-html/file-html-light.svg?v=89bf46bff9f009c4e923c00e12ba4791fecc43c7f10c24db8ff75585fe57503c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
