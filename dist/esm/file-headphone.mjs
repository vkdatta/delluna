export const name="file-headphone";
export const id="dl_3bf0f8cec5d2457fbbbc";
export const url=new URL("../icons/files-storage/files/file-headphone/file-headphone.svg?v=4f963f8c73209e374955694fb6e55a7dc8054d4621ea848a84ee2445c002b70f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
