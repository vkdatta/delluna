export const name="file-csv-bold";
export const id="dl_281d6f171a3440a0b86a";
export const url=new URL("../icons/files-storage/files/file-csv/file-csv-bold.svg?v=cc66f18191d3b9c0d2bbde92b071cdda3f0ccd5692ca329a3388e68f9c205777",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
