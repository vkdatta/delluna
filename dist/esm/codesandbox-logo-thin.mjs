export const name="codesandbox-logo-thin";
export const id="dl_e827badef3184367bd2d";
export const url=new URL("../icons/brands/logos/codesandbox-logo/codesandbox-logo-thin.svg?v=b16c514f1a8dcee4174a6400e9e23c2dade6bf43b4e913e1ef8e0c86b7ae6ea9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
