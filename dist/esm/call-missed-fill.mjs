export const name="call-missed-fill";
export const id="dl_85aacec02d9115af64c9";
export const url=new URL("../icons/communication/calls-contacts/call-missed/call-missed-fill.svg?v=59687db9aa961ae0c9781a4c51b65280d5fba26e2b911572ec92e50074b416d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
