import {
  CONSENT_MAX_AGE_MS,
  CONSENT_STORAGE_KEY,
  CONSENT_VERSION,
} from "@/config/cookies";

export function ConsentBootScript() {
  const script = `try{var raw=localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)});var record=raw?JSON.parse(raw):null;var decided=record&&typeof record.decidedAt==="string"?Date.parse(record.decidedAt):NaN;if(record&&record.version===${CONSENT_VERSION}&&record.necessary===true&&!Number.isNaN(decided)&&Date.now()-decided<${CONSENT_MAX_AGE_MS}){document.documentElement.dataset.consent="set";}}catch(e){}`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
