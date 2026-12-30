export const name="chevrons-right-left-thin";
export const id="dl_5be434bf6efd4f1195b9";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-right-left/chevrons-right-left-thin.svg?v=329b2fd3380938142f64ad6c73ae4e8879b14d787c54d42128208a82dfa53d71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
