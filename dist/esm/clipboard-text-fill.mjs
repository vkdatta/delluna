export const name="clipboard-text-fill";
export const id="dl_7af3792f92a443f08b90";
export const url=new URL("../icons/files-storage/documents-notes/clipboard-text/clipboard-text-fill.svg?v=f455443ef50d7e60aecd2b25411be752b444943b91afdb7775900473d603a468",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
