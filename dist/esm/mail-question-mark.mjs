export const name="mail-question-mark";
export const id="dl_d1292fb549c4463c91e3";
export const url=new URL("../icons/communication/email/mail-question-mark/mail-question-mark.svg?v=87f72e0d45e054fc6298f2e555fe1cb96680dda9b6318c71ae9cd9048a4ef1f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
