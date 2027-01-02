export const name="no-transfer";
export const id="dl_a134ecdcafb67b8930d7";
export const url=new URL("../icons/ui/status-alerts/no-transfer/no-transfer.svg?v=0ca063f99651cc7c866972413d7421de3fb15da048930560d91de6f6a70420f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
