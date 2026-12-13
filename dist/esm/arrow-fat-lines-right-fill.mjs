export const name="arrow-fat-lines-right-fill";
export const id="dl_8214e328a8b24a6490b3";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-lines-right/arrow-fat-lines-right-fill.svg?v=32bbce192327f4b551cbb3edd5c373115f687a1cb3f50ab03ba281e5ae28a594",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
