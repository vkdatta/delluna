export const name="folder-minus-light";
export const id="dl_e803c594b0d34f04bca8";
export const url=new URL("../icons/files-storage/folders/folder-minus/folder-minus-light.svg?v=3c891aa8025796523cbe9c59122772b359e241ecc39c13943833400b17c04d10",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
