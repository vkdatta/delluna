export const name="boat-bus-fill";
export const id="dl_22944999d346971a4d8f";
export const url=new URL("../icons/transport/air-sea/boat-bus/boat-bus-fill.svg?v=5175fa378d77bdd801511e1637759753b6c142463bb53c1fab0915cc0b735da1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
