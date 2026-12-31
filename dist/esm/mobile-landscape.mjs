export const name="mobile-landscape";
export const id="dl_02cde01f3fc3d233dd5f";
export const url=new URL("../icons/mobile/phone/mobile-landscape/mobile-landscape.svg?v=357efc6fcadc5d8ba80c5b8206f5beae8955291517ab2b7417a2cb2acfb57aa1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
