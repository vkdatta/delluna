export const name="acupuncture-fill";
export const id="dl_1cc1080cbb095e2b8524";
export const url=new URL("../icons/health-medical/medical-care/acupuncture/acupuncture-fill.svg?v=32678306a9eca4b125a4041559a89eff9fc237aaca1f33c64b5e0c8caa6c6f75",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
