export const name="fluid-balance-fill";
export const id="dl_afa710b0a38fe04819e9";
export const url=new URL("../icons/health-medical/medical-care/fluid-balance/fluid-balance-fill.svg?v=cd7f941c611ab63ef656e7c51ff27864f07f11f5e961c244c2da66f24315acfc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
