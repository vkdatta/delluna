export const name="do-not-step";
export const id="dl_0e9d2ea3f0efee35caa5";
export const url=new URL("../icons/ui/status-alerts/do-not-step/do-not-step.svg?v=76446d6967ebe1fb4159f27e3b0618726067bf68ac86dafcb97925ece31aed59",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
