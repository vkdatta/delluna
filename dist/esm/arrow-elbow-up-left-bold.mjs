export const name="arrow-elbow-up-left-bold";
export const id="dl_16c68b2be6b740b2af9f";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-up-left/arrow-elbow-up-left-bold.svg?v=6b39e917116d1d340905e1debbdf1aa9431badd20669245c48c93398c8cba53d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
