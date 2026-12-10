export type Lang = "en" | "ja";

function getLang(): Lang {
  const lang = document.documentElement.lang;
  return lang as Lang || "en";
}

type LangKey = "get" | "set" | "saveGameViaPowderworks" | "openDanBallPowderGame1Or2ToUsePowderworks";
type LangMap = Record<LangKey, string>;

const en: LangMap = {
  get: "Get .png",
  set: "Set .png",
  saveGameViaPowderworks: "Save game (via Powderworks)",
  openDanBallPowderGame1Or2ToUsePowderworks: "Open DAN-BALL Powder Game 1 or 2 to use Powderworks.",
}

const ja: LangMap = {
  get: ".pngを取得",
  set: ".pngを設定",
  saveGameViaPowderworks: "ゲームを保存（Powderworks経由）",
  openDanBallPowderGame1Or2ToUsePowderworks: "DAN-BALL Powder Game 1または2を開いてPowderworksを使用してください。",
}

const translations = {
  en,
  ja,
}

export function t(key: LangKey): string {
  const lang = getLang();
  return translations[lang][key];
}
