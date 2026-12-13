export const name="file-pen";
export const id="dl_fa7c975587914e9fb1fb";
export const url=new URL("../icons/files-storage/files/file-pen/file-pen.svg?v=1d8b244d678920ef1bd0ed5e736365b9222e737346535c95347a68c02e41e194",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
