import { campaign } from '../content/campaign'

/** Start and end of the campaign as timestamps, or null when no campaign is planned. */
export const campaignWindow = campaign ? { start: Date.parse(campaign.start), end: Date.parse(campaign.end) } : null

/**
 * Runs before the first paint, on every page: flags the document while a campaign is on, so the
 * home page opens on the announcement without waiting for React (the pages are built ahead of time
 * and cannot know today's date).
 */
export const campaignFlagScript = campaignWindow
  ? `(function(){var n=Date.now();if(n>=${campaignWindow.start}&&n<=${campaignWindow.end})document.documentElement.setAttribute('data-campagne','on')})()`
  : null
