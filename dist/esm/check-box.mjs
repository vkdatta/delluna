export const name="check-box";
export const id="dl_ddd884a9fd836fb0374e";
export const url=new URL("../icons/ui/selection-controls/check-box/check-box.svg?v=adf6232297cc2eb341648b459330d00ca493898eaa478d7655327788c6a49df4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
