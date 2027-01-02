export const name="smoking-rooms-fill";
export const id="dl_88a51e3a0894a5a70c5c";
export const url=new URL("../icons/health-medical/medical-care/smoking-rooms/smoking-rooms-fill.svg?v=42b0cab00f789c9c01dd4a2d1ece9f0ba0f7a8f6ad76771d4e8e37158fd21e70",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
