export const name="sms-fill";
export const id="dl_c60d2fc8ed1ad57ef5e9";
export const url=new URL("../icons/communication/chat-messages/sms/sms-fill.svg?v=d9138fb334f882e8492f5f213bc897a5ba2c9cef84b45e8d6891339b5b6dc54c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
