export const name="background-replace-fill";
export const id="dl_7a12a68afa585af62184";
export const url=new URL("../icons/arrows/swap-sync/background-replace/background-replace-fill.svg?v=a29b717ae74c02b02dbbf99ac84da649f2ea1555b595fb01a7e2cc79a6830828",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
