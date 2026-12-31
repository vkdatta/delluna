export const name="bug-bold";
export const id="dl_0caa701d6ccc4188873b";
export const url=new URL("../icons/bug-folder-icons/bug/bug-bold.svg?v=3c6cab0fb9e7b404fbbbca3fe4525986161fc09729c9aa508268af6b0f112bde",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
