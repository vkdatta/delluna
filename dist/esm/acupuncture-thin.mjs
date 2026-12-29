export const name="acupuncture-thin";
export const id="dl_59dc0f60cb144f2bb4b5";
export const url=new URL("../icons/health-medical/medical-care/acupuncture/acupuncture-thin.svg?v=b20af08d9c9a463ac6811db8b751f76f241f977e68f85607d5e62e1cb527c4e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
