export const name="sensors-krx";
export const id="dl_5d0a4b1d343f57bf4bbb";
export const url=new URL("../icons/smart-home/sensors-detectors/sensors-krx/sensors-krx.svg?v=bb1fc598d25d75d7b4a8c693cbea7359414b413da91c07b7d67b098da0c7b75c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
