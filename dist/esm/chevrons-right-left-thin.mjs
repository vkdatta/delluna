export const name="chevrons-right-left-thin";
export const id="dl_5be434bf6efd4f1195b9";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-right-left/chevrons-right-left-thin.svg?v=244f55cb71a2dbc50bed4f37c191088c5b0442f9b087fa9226c880332fb55609",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
