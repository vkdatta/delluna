export const name="inbox-fill";
export const id="dl_3ad2eeb541b953ef929d";
export const url=new URL("../icons/communication/email/inbox/inbox-fill.svg?v=989958eb0ffcbac1475b83407b9f3ea1f73f444ceb09d4c0aff7fadf8e47cdb3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
