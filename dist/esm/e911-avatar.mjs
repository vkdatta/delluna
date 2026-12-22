export const name="e911-avatar";
export const id="dl_414fd714d797418f4f0b";
export const url=new URL("../icons/communication/calls-contacts/e911-avatar/e911-avatar.svg?v=e0bd4f6b1292c87f93673f283a52b7ef8d964dc457a92155ebd7237564ccfdee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
