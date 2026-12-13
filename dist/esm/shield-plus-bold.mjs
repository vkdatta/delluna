export const name="shield-plus-bold";
export const id="dl_67bba5307c38580f4bbb";
export const url=new URL("../icons/security/shields-protection/shield-plus/shield-plus-bold.svg?v=c929fe67e3d3c47ce0307c5d5615a51bd163b5c425037ea2ba631969e3e8cb15",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
