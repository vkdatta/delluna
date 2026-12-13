export const name="document";
export const id="dl_80b8940475aa49eeb5f2";
export const url=new URL("../icons/files-storage/documents-notes/document/document.svg?v=7ea3fe181fc542fc3f14ce59ad0331faae6dd28d2d546ad2d7e10150659c74b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
