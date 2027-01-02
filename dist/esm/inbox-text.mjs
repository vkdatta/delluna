export const name="inbox-text";
export const id="dl_52f82acf1de4f26b9cca";
export const url=new URL("../icons/communication/email/inbox-text/inbox-text.svg?v=9c02e94f7952c632b71917315490d8bd166091564deabce0df059ecc88b70e01",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
