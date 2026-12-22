export const name="sim_card_download-fill";
export const id="dl_60c71d2a08c70516b77d";
export const url=new URL("../icons/mobile/cellular-signal/sim_card_download/sim_card_download-fill.svg?v=08317e0bcc32eb02da7efc92168bf831bdf05c596d61e5c41cdc141a8464b3e7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
