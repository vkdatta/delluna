export const name="list-chevrons-down-up-thin";
export const id="dl_68e80e9c75084ef2a379";
export const url=new URL("../icons/delluna-arrows-chevrons/list-chevrons-down-up/list-chevrons-down-up-thin.svg?v=0a5b40658c0580971744285a1f6248b7ea3238c89559124a21fee98a9c462c8e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
