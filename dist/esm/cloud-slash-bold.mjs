export const name="cloud-slash-bold";
export const id="dl_ec16ad3f77324a718356";
export const url=new URL("../icons/files-storage/cloud/cloud-slash/cloud-slash-bold.svg?v=adf6d0174fc57521734cb4f41bb502c3b415f25c34e4a4e036389cbe2d0f4833",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
