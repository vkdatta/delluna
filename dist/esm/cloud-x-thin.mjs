export const name="cloud-x-thin";
export const id="dl_eb34554bc2a14e8ab258";
export const url=new URL("../icons/files-storage/cloud/cloud-x/cloud-x-thin.svg?v=216c72971e82ed5b55461db32d8bc4804fb59dfc63c38ee3197a735c4278e1fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
