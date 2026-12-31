export const name="arrow-big-up-duotone";
export const id="dl_9091533e67984b76aa52";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-up/arrow-big-up-duotone.svg?v=9a70f176a57dc24ae41d177ff49dc86a7449b2dd3391200d04ee06303722c6b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
