export const name="business_messages-fill";
export const id="dl_b003cdca490a94ec7998";
export const url=new URL("../icons/education-work/business-office/business_messages/business_messages-fill.svg?v=8069fb1435e312edad26f6c78d8a54b29e94810a80de43cbc1cee38308175776",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
