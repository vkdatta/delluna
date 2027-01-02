export const name="specific-gravity";
export const id="dl_7b315fe13252eb601ca1";
export const url=new URL("../icons/health-medical/science-lab/specific-gravity/specific-gravity.svg?v=abb91abe07cd3e8d947ca926008390f65e4b591aa57002ff91ef267a30ea8d97",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
