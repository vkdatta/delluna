export const name="door-thin";
export const id="dl_ab51fb2bbc6f4bbebc2a";
export const url=new URL("../icons/smart-home/doors-windows-furniture/door/door-thin.svg?v=93c1edc75f2cb123a3c232e2fdabef28a901f255cd28f5879b591647be043576",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
