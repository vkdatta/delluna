export const name="chevron-first-light";
export const id="dl_445d9b9f7792439eaa83";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-first/chevron-first-light.svg?v=9975eb357ced7c6d446692c6f3ec2d5cf362cc3f2fb7232e084aae0372f3031e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
