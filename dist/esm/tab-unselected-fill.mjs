export const name="tab-unselected-fill";
export const id="dl_990854a45f7a59de9e21";
export const url=new URL("../icons/ui/windows-tabs/tab-unselected/tab-unselected-fill.svg?v=92fa951f29f17c4103eae44390793008e4d26cf427520b8e2a569f1dd6f0df87",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
