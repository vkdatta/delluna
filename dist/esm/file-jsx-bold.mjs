export const name="file-jsx-bold";
export const id="dl_d51a847f9e644c44a793";
export const url=new URL("../icons/files-storage/files/file-jsx/file-jsx-bold.svg?v=c5ab6f1e5ba0cbcbcfbebe38e936d86dc23644ad59ed11732ea01247f36f6f5f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
