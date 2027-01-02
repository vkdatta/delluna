export const name="acupuncture-duotone";
export const id="dl_df42db3801ad470c979a";
export const url=new URL("../icons/health-medical/medical-care/acupuncture/acupuncture-duotone.svg?v=b48d2762f173a1bcccd6921b9b14fe2c1e646d16ec6f2380acc2641852c76cfb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
