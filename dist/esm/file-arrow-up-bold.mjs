export const name="file-arrow-up-bold";
export const id="dl_c67dc6a267ec411aaa25";
export const url=new URL("../icons/files-storage/files/file-arrow-up/file-arrow-up-bold.svg?v=89ad46701b8876b74636a09a562118b330883bd46801f14136f5316c4b511def",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
