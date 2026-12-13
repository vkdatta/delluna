export const name="contact_page";
export const id="dl_59a11646ade9c4d0e82a";
export const url=new URL("../icons/communication/calls-contacts/contact_page/contact_page.svg?v=4130e224468fb9ccb664ac083d4e5cec17246242e82bf592a2b9c40917c5799c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
