export const name="layout-thin";
export const id="dl_41c5f8c617f840918caa";
export const url=new URL("../icons/ui/layout-panels/layout/layout-thin.svg?v=dae3455231334c80357067ffa326708b587f85323359e93a84aaadbda0d084f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
