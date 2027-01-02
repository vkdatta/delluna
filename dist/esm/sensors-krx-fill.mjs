export const name="sensors-krx-fill";
export const id="dl_4e5ffdeeece31485b916";
export const url=new URL("../icons/smart-home/sensors-detectors/sensors-krx/sensors-krx-fill.svg?v=1709e257f207f1f69ebfaae90c0fca472905c4fd2f6a704c16e72f66a3e4d89f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
