export const name="arrow-elbow-right-down-light";
export const id="dl_574cf7c990fe4631abc4";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-right-down/arrow-elbow-right-down-light.svg?v=f300fdac2e800c738069002bc99bb532fec554f625dc4c9c19897c71a15362a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
