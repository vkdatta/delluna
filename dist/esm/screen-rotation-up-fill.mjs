export const name="screen-rotation-up-fill";
export const id="dl_ee308d995ff09ffc5125";
export const url=new URL("../icons/mobile/screen-display/screen-rotation-up/screen-rotation-up-fill.svg?v=b4f8b184d60613d83cbf2018dde28ad14b8ba32dd79cdb50e502ec74d9a2aec3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
