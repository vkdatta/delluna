export const name="tab-close-inactive-fill";
export const id="dl_1eecd0aab973b69950dd";
export const url=new URL("../icons/ui/windows-tabs/tab-close-inactive/tab-close-inactive-fill.svg?v=192422b257e5f072023fe0c1204445350b7f185e64ff2094f2307d6e98733b2f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
