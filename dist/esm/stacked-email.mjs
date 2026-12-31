export const name="stacked-email";
export const id="dl_c01f37ccf5d7ce828082";
export const url=new URL("../icons/communication/email/stacked-email/stacked-email.svg?v=21b5a460c9f84715cbb290b333913d592c24cd1d5977a8103b87cb309ca5cfed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
