export const name="arrow-square-down-right-thin";
export const id="dl_5882f75b873e43faa8dd";
export const url=new URL("../icons/arrows/in-circle-square/arrow-square-down-right/arrow-square-down-right-thin.svg?v=8c12f97f0bb88ad9205709b9d021d4d35e19b986d410252ee37598367a9b5da5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
