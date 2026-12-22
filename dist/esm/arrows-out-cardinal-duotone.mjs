export const name="arrows-out-cardinal-duotone";
export const id="dl_0c0c1c10da9b483181b9";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-cardinal/arrows-out-cardinal-duotone.svg?v=b6c49841411fe6d8f1de365c241688b3c3e1325d2726f6cd5323e5ebe4f05f4a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
