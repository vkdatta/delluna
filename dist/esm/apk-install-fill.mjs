export const name="apk-install-fill";
export const id="dl_0453e30006289e9a0028";
export const url=new URL("../icons/mobile/apps/apk-install/apk-install-fill.svg?v=c6d02a5924ce8cd8927d3cdba70e2fa53ca3e378e4a98cf62e187c15c3ddbf49",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
