export const name="chevron-last-thin";
export const id="dl_66fa7f2b8abe43b8a2eb";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-last/chevron-last-thin.svg?v=56a94c16fe4faf86d071955331ca2bb6945fe27f529f057c77f44cdc09a8492c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
