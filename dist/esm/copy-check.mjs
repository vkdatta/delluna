export const name="copy-check";
export const id="dl_1a50b0fb8e184ada9f15";
export const url=new URL("../icons/ui/selection-controls/copy-check/copy-check.svg?v=29d53b22318c8a24522dce05a112142b581590c7f5b84bf9fca038501ccbf102",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
