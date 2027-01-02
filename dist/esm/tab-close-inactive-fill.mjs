export const name="tab-close-inactive-fill";
export const id="dl_1eecd0aab973b69950dd";
export const url=new URL("../icons/ui/windows-tabs/tab-close-inactive/tab-close-inactive-fill.svg?v=c65d70580499f1ce0b534e99353293932db0bb1fa3477a94978c47b38cfaeb47",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
