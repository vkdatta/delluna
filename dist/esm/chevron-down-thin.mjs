export const name="chevron-down-thin";
export const id="dl_9bc5f777bf0a41a491aa";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-down/chevron-down-thin.svg?v=91d336d35f9ca10e815b54d4034058b6763d3c793f0591e96efaaf420b6f0bb2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
