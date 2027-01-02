export const name="vo2-max";
export const id="dl_34cfb054a581bd53efd0";
export const url=new URL("../icons/health-medical/medical-care/vo2-max/vo2-max.svg?v=f038914bec68aa77ddf9d5050aee3f3cb13508d471e383ee1c601d21204a17d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
