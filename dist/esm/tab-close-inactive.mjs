export const name="tab-close-inactive";
export const id="dl_5201c184f8f4e192d407";
export const url=new URL("../icons/ui/windows-tabs/tab-close-inactive/tab-close-inactive.svg?v=2de7cab2919c6c2a94fdfe725814199e11333606624664f25572cb4e8758a121",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
