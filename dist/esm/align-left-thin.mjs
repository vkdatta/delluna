export const name="align-left-thin";
export const id="dl_3c23fd36b2384723bff7";
export const url=new URL("../icons/ui/alignment-distribution/align-left/align-left-thin.svg?v=74b0204e2a46e177f92350599eafd097e36ad790934509efabcca5d1dad52688",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
