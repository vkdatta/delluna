export const name="microsoft-powerpoint-logo-light";
export const id="dl_f9c0755de7c34565a609";
export const url=new URL("../icons/brands/logos/microsoft-powerpoint-logo/microsoft-powerpoint-logo-light.svg?v=e78527b78bf4e4f50863bf0930f74b1210a59ae29871fa3a08f9a38f755e01ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
