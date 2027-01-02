export const name="split-scene-down-fill";
export const id="dl_20c5a4647de48b0456c5";
export const url=new URL("../icons/ui/layout-panels/split-scene-down/split-scene-down-fill.svg?v=0441d7513278f8abc1b0bc954ae3ed938d19e643c5ab887caa305840dfd38135",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
