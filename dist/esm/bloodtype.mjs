export const name="bloodtype";
export const id="dl_811ff300409dfc5660db";
export const url=new URL("../icons/health-medical/medical-care/bloodtype/bloodtype.svg?v=42753567faf1b836bfe7dbe3bea3c4ea447724aae2b4a9af9a351990bf4b492d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
