export const name="laptop-chromebook";
export const id="dl_68229081a26c12dbde66";
export const url=new URL("../icons/devices/computers/laptop-chromebook/laptop-chromebook.svg?v=473dfc3add161960b8b1eae38e0b145e16d22827dad8ae4d552379d5ac8fbabf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
