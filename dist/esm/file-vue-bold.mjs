export const name="file-vue-bold";
export const id="dl_a54dc2fa9c1d4d938d14";
export const url=new URL("../icons/files-storage/files/file-vue/file-vue-bold.svg?v=40a429eeb895ab04d90c9aa041531963aecd6acd72edd1fbcf75b1f7f954f5b8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
