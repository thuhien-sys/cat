import { Composition } from "remotion";
import { goldPrices20261003 } from "./episodes/2026-10-03-gold";
import { gasolinePrices20261008 } from "./episodes/2026-10-08-gasoline";
import { commercialBanks20261011 } from "./episodes/2026-10-11-banks";
import { creditExtension20261018 } from "./episodes/2026-10-18-credit";
import { creditExtensionPart220261019 } from "./episodes/2026-10-19-credit-2";
import { a2aPayments20261020 } from "./episodes/2026-10-20-a2a";
import { currentAccount20261022 } from "./episodes/2026-10-22-current-account";
import { weeklyQuiz20261023 } from "./episodes/2026-10-23-weekly-quiz";
import { creditVsDebit20261025 } from "./episodes/2026-10-25-cards";
import { digitalBanking20261027 } from "./episodes/2026-10-27-digital-banking";
import { mbVsTechcombank20261029 } from "./episodes/2026-10-29-mb-techcombank";
import { marketUpdate20261030 } from "./episodes/2026-10-30-markets";
import { loanDocuments20261102 } from "./episodes/2026-11-02-loan-documents";
import { corporateDocuments20261103 } from "./episodes/2026-11-03-charter";
import { inflationRatesFx20261104 } from "./episodes/2026-11-04-inflation-rates-fx";
import { aiPhamHyHieu20261213 } from "./episodes/2026-12-13-ai-pham-hy-hieu";
import { vietnamGrowth20261214 } from "./episodes/2026-12-14-vietnam-growth";
import { wages20261215, wagesHookOptions } from "./episodes/2026-12-15-wages";
import { fed20261216, fedHookOptions } from "./episodes/2026-12-16-fed";
import { trade20261216, tradeHookOptions } from "./episodes/2026-12-16-trade";
import { rates20261217, ratesHookOptions } from "./episodes/2026-12-17-rates";
import { fuel20261217, fuelHookOptions } from "./episodes/2026-12-17-fuel";
import { dollar20261218, dollarHookOptions } from "./episodes/2026-12-18-dollar";
import { flights20261218, flightsHookOptions } from "./episodes/2026-12-18-flights";
import { gold20261220, goldHookOptions } from "./episodes/2026-12-20-gold";
import { vat20261220, vatHookOptions } from "./episodes/2026-12-20-vat";
import { deficitHookOptions, trade20261221 } from "./episodes/2026-12-21-trade";
import { scam20261221, scamHookOptions } from "./episodes/2026-12-21-scam";
import { deposits20261222, depositsHookOptions } from "./episodes/2026-12-22-deposits";
import { sugar20261223, sugarHookOptions } from "./episodes/2026-12-23-sugar";
import { credit20261224, creditHookOptions } from "./episodes/2026-12-24-credit";
import { hold20261225, holdHookOptions } from "./episodes/2026-12-25-hold";
import { remit20261225, remitHookOptions } from "./episodes/2026-12-25-remit";
import { lez20261226, lezHookOptions } from "./episodes/2026-12-26-lez";
import { stocks20261227, stocksHookOptions } from "./episodes/2026-12-27-stocks";
import { loans20261227, loansHookOptions } from "./episodes/2026-12-27-loans";
import { dormant20261227, dormantHookOptions } from "./episodes/2026-12-27-dormant";
import { usedphones20261228, usedphonesHookOptions } from "./episodes/2026-12-28-usedphones";
import { aichat20261228, aichatHookOptions } from "./episodes/2026-12-28-aichat";
import { HookReel, hookReelFrames } from "./NewsBrief/HookReel";
import { episodeFrames, NewsBrief } from "./NewsBrief/NewsBrief";
import { Episode } from "./NewsBrief/types";
import { VIDEO } from "./theme";

// Add each new episode here; the key becomes the composition id.
const EPISODES: Record<string, Episode> = {
  "EP-2026-10-03-gold": goldPrices20261003,
  "EP-2026-10-08-gasoline": gasolinePrices20261008,
  "EP-2026-10-11-banks": commercialBanks20261011,
  "EP-2026-10-18-credit": creditExtension20261018,
  "EP-2026-10-19-credit-2": creditExtensionPart220261019,
  "EP-2026-10-20-a2a": a2aPayments20261020,
  "EP-2026-10-22-current-account": currentAccount20261022,
  "EP-2026-10-23-weekly-quiz": weeklyQuiz20261023,
  "EP-2026-10-25-cards": creditVsDebit20261025,
  "EP-2026-10-27-digital-banking": digitalBanking20261027,
  "EP-2026-10-29-mb-techcombank": mbVsTechcombank20261029,
  "EP-2026-10-30-markets": marketUpdate20261030,
  "EP-2026-11-02-loan-documents": loanDocuments20261102,
  "EP-2026-11-03-charter": corporateDocuments20261103,
  "EP-2026-11-04-inflation-rates-fx": inflationRatesFx20261104,
  "EP-2026-12-13-ai-pham-hy-hieu": aiPhamHyHieu20261213,
  "EP-2026-12-14-vietnam-growth": vietnamGrowth20261214,
  "EP-2026-12-15-wages": wages20261215,
  "EP-2026-12-16-fed": fed20261216,
  "EP-2026-12-16-trade": trade20261216,
  "EP-2026-12-17-rates": rates20261217,
  "EP-2026-12-17-fuel": fuel20261217,
  "EP-2026-12-18-dollar": dollar20261218,
  "EP-2026-12-18-flights": flights20261218,
  "EP-2026-12-20-gold": gold20261220,
  "EP-2026-12-20-vat": vat20261220,
  "EP-2026-12-21-trade": trade20261221,
  "EP-2026-12-21-scam": scam20261221,
  "EP-2026-12-22-deposits": deposits20261222,
  "EP-2026-12-23-sugar": sugar20261223,
  "EP-2026-12-24-credit": credit20261224,
  "EP-2026-12-25-hold": hold20261225,
  "EP-2026-12-25-remit": remit20261225,
  "EP-2026-12-26-lez": lez20261226,
  "EP-2026-12-27-stocks": stocks20261227,
  "EP-2026-12-27-loans": loans20261227,
  "EP-2026-12-27-dormant": dormant20261227,
  "EP-2026-12-28-usedphones": usedphones20261228,
  "EP-2026-12-28-aichat": aichat20261228,
};

// Every hook style for an episode back to back, for choosing its opener.
const HOOK_OPTIONS = {
  "HOOKS-2026-12-15-wages": { hooks: Object.values(wagesHookOptions), channel: wages20261215.channel },
  "HOOKS-2026-12-16-fed": { hooks: Object.values(fedHookOptions), channel: fed20261216.channel },
  "HOOKS-2026-12-16-trade": { hooks: Object.values(tradeHookOptions), channel: trade20261216.channel },
  "HOOKS-2026-12-17-rates": { hooks: Object.values(ratesHookOptions), channel: rates20261217.channel },
  "HOOKS-2026-12-17-fuel": { hooks: Object.values(fuelHookOptions), channel: fuel20261217.channel },
  "HOOKS-2026-12-18-dollar": { hooks: Object.values(dollarHookOptions), channel: dollar20261218.channel },
  "HOOKS-2026-12-18-flights": { hooks: Object.values(flightsHookOptions), channel: flights20261218.channel },
  "HOOKS-2026-12-20-gold": { hooks: Object.values(goldHookOptions), channel: gold20261220.channel },
  "HOOKS-2026-12-20-vat": { hooks: Object.values(vatHookOptions), channel: vat20261220.channel },
  "HOOKS-2026-12-21-trade": { hooks: Object.values(deficitHookOptions), channel: trade20261221.channel },
  "HOOKS-2026-12-21-scam": { hooks: Object.values(scamHookOptions), channel: scam20261221.channel },
  "HOOKS-2026-12-22-deposits": { hooks: Object.values(depositsHookOptions), channel: deposits20261222.channel },
  "HOOKS-2026-12-23-sugar": { hooks: Object.values(sugarHookOptions), channel: sugar20261223.channel },
  "HOOKS-2026-12-24-credit": { hooks: Object.values(creditHookOptions), channel: credit20261224.channel },
  "HOOKS-2026-12-25-hold": { hooks: Object.values(holdHookOptions), channel: hold20261225.channel },
  "HOOKS-2026-12-25-remit": { hooks: Object.values(remitHookOptions), channel: remit20261225.channel },
  "HOOKS-2026-12-26-lez": { hooks: Object.values(lezHookOptions), channel: lez20261226.channel },
  "HOOKS-2026-12-27-stocks": { hooks: Object.values(stocksHookOptions), channel: stocks20261227.channel },
  "HOOKS-2026-12-27-loans": { hooks: Object.values(loansHookOptions), channel: loans20261227.channel },
  "HOOKS-2026-12-27-dormant": { hooks: Object.values(dormantHookOptions), channel: dormant20261227.channel },
  "HOOKS-2026-12-28-usedphones": { hooks: Object.values(usedphonesHookOptions), channel: usedphones20261228.channel },
  "HOOKS-2026-12-28-aichat": { hooks: Object.values(aichatHookOptions), channel: aichat20261228.channel },
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {Object.entries(EPISODES).map(([id, episode]) => (
        <Composition
          key={id}
          id={id}
          component={NewsBrief}
          durationInFrames={episodeFrames(episode)}
          fps={VIDEO.fps}
          width={VIDEO.width}
          height={VIDEO.height}
          defaultProps={{ episode }}
        />
      ))}
      {Object.entries(HOOK_OPTIONS).map(([id, props]) => (
        <Composition
          key={id}
          id={id}
          component={HookReel}
          durationInFrames={hookReelFrames(props.hooks)}
          fps={VIDEO.fps}
          width={VIDEO.width}
          height={VIDEO.height}
          defaultProps={props}
        />
      ))}
    </>
  );
};
