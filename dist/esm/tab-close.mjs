export const name="tab-close";
export const id="dl_a04e6e48d4620452ca39";
export const url=new URL("../icons/ui/windows-tabs/tab-close/tab-close.svg?v=f934cc04f3a32f94aee39b74fce2fea5c726b258450f1e75d251fbffe4fb37c5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
