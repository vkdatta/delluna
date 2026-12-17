export const name="cloud-warning-bold";
export const id="dl_55737ab971d442d9ae7c";
export const url=new URL("../icons/files-storage/cloud/cloud-warning/cloud-warning-bold.svg?v=a6508be8058e9c81f7f691c5935a79d769c6f10ae46bd73354c96e717cc0a76d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
