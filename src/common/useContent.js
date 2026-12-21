import { useLanguage } from "common/LanguageProvider";
import { translations } from "content/translations";

/** @returns {import("../types").TranslationSet} */
const useContent = () => {
  const { language } = useLanguage();
  return translations[language] || translations.English;
};

export default useContent;
