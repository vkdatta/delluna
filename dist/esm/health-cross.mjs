export const name="health-cross";
export const id="dl_6cba4351cb005ebe48fb";
export const url=new URL("../icons/health-medical/medical-care/health-cross/health-cross.svg?v=3ed7fde6d07be5453e402d908a3cbe16790ca1e22cd65994ff4209f49c9c6745",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
