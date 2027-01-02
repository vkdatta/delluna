export const name="ventilator";
export const id="dl_78c27f4d1ad27f2a89fe";
export const url=new URL("../icons/health-medical/medical-care/ventilator/ventilator.svg?v=501fa0e2ba9e530a07c716187f867741ec6013edfb50db1255b65a3b0ad55f2e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
