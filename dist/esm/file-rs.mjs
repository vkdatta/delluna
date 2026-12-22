export const name="file-rs";
export const id="dl_1f788dde1d5c431080c8";
export const url=new URL("../icons/files-storage/files/file-rs/file-rs.svg?v=6832c7bff9c1665aae40ececf6b45c19d5f075fdeb0c40b04a3eda85856b30fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
