export const name="sentiment_excited";
export const id="dl_482af2b6d4a37053c01c";
export const url=new URL("../icons/people/faces-emotions/sentiment_excited/sentiment_excited.svg?v=2923dee2775e33213c44f3be783405a478a13c502251066c110764fe22858255",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
