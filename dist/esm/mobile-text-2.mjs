export const name="mobile-text-2";
export const id="dl_6bd5d65fc9610e0bf674";
export const url=new URL("../icons/mobile/phone/mobile-text-2/mobile-text-2.svg?v=f400fde9cffdaf4e7ad4950da0a235b068506760188e973cc9a0fa70ea532705",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
