export const name="task-alt-fill";
export const id="dl_864c33e6c91615a51f91";
export const url=new URL("../icons/ui/selection-controls/task-alt/task-alt-fill.svg?v=ec446dac915148e33933dd18641046f9ff12c3b6dd048b430dfa5e7347bbf120",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
