export const name="chevron-line-down-thin";
export const id="dl_f279f00faa6d4611b4f3";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-line-down/chevron-line-down-thin.svg?v=cbecd52b7b12aabebf3e00d833d8d14d8feec0089b120b0d822093706fc97946",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
