export const name="chevron-line-down-light";
export const id="dl_bdd66574283b43468a44";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-line-down/chevron-line-down-light.svg?v=4a859eae8506ceada8ec2ec773c089831943fb2e219987098e3a499a891470f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
