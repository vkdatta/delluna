export const name="checks-duotone";
export const id="dl_48b779549dd34db7997e";
export const url=new URL("../icons/ui/selection-controls/checks/checks-duotone.svg?v=94f1a6a661ad1b805687983b56cb2fde921a3a069b2e4f8af78b58e3e72309ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
