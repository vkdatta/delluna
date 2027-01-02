export const name="faucet";
export const id="dl_bbdb98c3a48dcaeeecd5";
export const url=new URL("../icons/smart-home/appliances-kitchen/faucet/faucet.svg?v=e77c96c2fbd8af00bb79ef1c0f2b3302586e0d8248af668a25f55e3fce6414d9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
