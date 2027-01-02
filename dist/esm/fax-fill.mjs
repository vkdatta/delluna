export const name="fax-fill";
export const id="dl_81f4a98f74c2f34607d8";
export const url=new URL("../icons/communication/calls-contacts/fax/fax-fill.svg?v=f675fa3685017d733df1a3359e6bfdbe81133a7e8fa1f86bd36e1754f4ce778d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
