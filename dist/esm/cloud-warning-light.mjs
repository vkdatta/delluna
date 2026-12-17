export const name="cloud-warning-light";
export const id="dl_50d5a556cfb64f279037";
export const url=new URL("../icons/files-storage/cloud/cloud-warning/cloud-warning-light.svg?v=43ef990b03fec082c3d55e6b9cdc131d88d95c0084a2e31ec70e560132205777",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
