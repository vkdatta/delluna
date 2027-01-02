export const name="arrow-big-up-thin";
export const id="dl_47f6b45b61d24fb98755";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-up/arrow-big-up-thin.svg?v=e9ba4409e1e41001e478eb33bc84d5f4dd56e162381ada3bb5ef17b17cf0b682",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
