export const name="escalator-up-bold";
export const id="dl_42cb4903f6af4d61bb3d";
export const url=new URL("../icons/smart-home/doors-windows-furniture/escalator-up/escalator-up-bold.svg?v=26a8c574b64966113c0b2d77856d37646fcaa08e561760b7157fa458b03100e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
