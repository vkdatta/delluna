export const name="add-thin";
export const id="dl_978f948842b74a15b813";
export const url=new URL("../icons/math/operators/add/add-thin.svg?v=512809a7834cd885adaf253b7ee4b16c7fa9bcc4d5803514116321dc2eafc6ee",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
