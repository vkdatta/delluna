export const name="stacks-fill";
export const id="dl_8180f1cc2f29ab2e0431";
export const url=new URL("../icons/ui/layout-panels/stacks/stacks-fill.svg?v=622889ebd88ec2b63a9b62033e01cb2be1ba8d760870a24967852adf97e5f8ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
