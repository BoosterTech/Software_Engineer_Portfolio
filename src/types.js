/**
 * Central JSDoc types for the portfolio.
 * This file has no runtime exports; it only declares types for documentation and IDE support.
 */

/**
 * @typedef {'English'|'Polish'|'Spanish'} Language
 */

/**
 * @typedef {Object} LocalizedText
 * @property {string} English
 * @property {string} Polish
 * @property {string} Spanish
 */

/**
 * @typedef {Object} Project
 * @property {LocalizedText} title
 * @property {LocalizedText} description
 * @property {string} imageURL
 * @property {string} [modalImageURL]
 * @property {string} GitHubPagesURL
 * @property {string} GitHubRepoURL
 * @property {LocalizedText} [GitHubPagesURLTag]
 * @property {LocalizedText} [GitHubRepoURLTag]
 * @property {string} [variant]
 * @property {string[]} [technologies]
 */

/**
 * @typedef {Object} TranslationSet
 * @property {Object} home
 * @property {Object} about
 * @property {Object} contact
 * @property {Object} error
 * @property {Object} footer
 * @property {Object} nav
 * @property {Object} projects
 */

/**
 * @typedef {Object} Translations
 * @property {TranslationSet} English
 * @property {TranslationSet} Polish
 * @property {TranslationSet} Spanish
 */

/**
 * @typedef {Object} LanguageState
 * @property {Language} language
 */
