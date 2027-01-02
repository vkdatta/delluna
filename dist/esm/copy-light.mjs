export const name="copy-light";
export const id="dl_f1f9dc940781430195f9";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/copy/copy-light.svg?v=e618ad34a0f9154ce08362ba4b843286721d598328a056d0795d0eee7500397d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
