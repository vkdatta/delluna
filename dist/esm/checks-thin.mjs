export const name="checks-thin";
export const id="dl_9d8cc23325da46f49f99";
export const url=new URL("../icons/ui/selection-controls/checks/checks-thin.svg?v=9cf3619b645ab080bd8cabed476c98548928ad0363e25a8f27139616ed5015ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
