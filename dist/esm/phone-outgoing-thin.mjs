export const name="phone-outgoing-thin";
export const id="dl_60951c99fd094c269958";
export const url=new URL("../icons/communication/calls-contacts/phone-outgoing/phone-outgoing-thin.svg?v=0dc57984706159b05813ce95e907c45a60b440c7f82db95a4f6310bdb7e5cf28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
