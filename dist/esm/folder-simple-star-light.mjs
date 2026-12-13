export const name="folder-simple-star-light";
export const id="dl_a3373c2c0ac64d63b69e";
export const url=new URL("../icons/files-storage/folders/folder-simple-star/folder-simple-star-light.svg?v=2e27a3769dd5dbfe2250867a9c9c8ad5705ff9175e2e6afe2c37c52cd9530e6e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
