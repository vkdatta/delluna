export const name="fluid-med-fill";
export const id="dl_bb395feffbb64e0ea5df";
export const url=new URL("../icons/health-medical/medical-care/fluid-med/fluid-med-fill.svg?v=94bbb1d315870e0980d6c96dd3290620fe26dacd55d7bb470acacd64fb08fb7e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
