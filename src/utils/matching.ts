import { AnswersState } from '../data/questions';
import { OpportunityMatch, OpportunityRecord } from '../types/opportunity';

interface OpportunityProfile {
  directInterests: string[];
  indirectInterests: string[];
  domainSkills: string[];
  supportingSkills: string[];
  styles: string[];
  settings: string[];
  offersGuidedTraining: boolean;
  physicalTags: Array<'lifting' | 'standing' | 'bending' | 'demanding' | 'outdoor'>;
  mentionsChecks: boolean;
  requiresDriving?: boolean;
  regularCommitment: boolean;
  keywords: string[];
}

const OPPORTUNITY_PROFILES: Record<string, OpportunityProfile> = {
  TOM001: {
    directInterests: ['Helping people', 'Older people'],
    indirectInterests: [],
    domainSkills: ['Older people'],
    supportingSkills: ['Communication / listening'],
    styles: ['Meeting and talking with people'],
    settings: ['Mostly indoors'],
    offersGuidedTraining: true,
    physicalTags: [],
    mentionsChecks: true,
    regularCommitment: true,
    keywords: ['aged', 'resident', 'chat', 'games', 'companionship', 'conversation', 'older'],
  },
  TOM002: {
    directInterests: ['Helping people', 'Older people'],
    indirectInterests: [],
    domainSkills: ['Older people'],
    supportingSkills: ['Communication / listening'],
    styles: ['Meeting and talking with people'],
    settings: ['Mostly indoors'],
    offersGuidedTraining: true,
    physicalTags: [],
    mentionsChecks: true,
    regularCommitment: false,
    keywords: ['reading', 'singing', 'conversation', 'aged', 'older'],
  },
  TOM003: {
    directInterests: ['Driving', 'Young people', 'Teaching / mentoring'],
    indirectInterests: ['Helping people'],
    domainSkills: ['Driving', 'Teaching / coaching', 'Working with young people'],
    supportingSkills: ['Communication / listening', 'Leadership'],
    styles: ['Meeting and talking with people'],
    settings: ['Mixture'],
    offersGuidedTraining: true,
    physicalTags: [],
    mentionsChecks: true,
    requiresDriving: true,
    regularCommitment: false,
    keywords: ['driving', 'driver', 'learner', 'youth', 'young', 'mentor', 'coaching'],
  },
  TOM004: {
    directInterests: ['Retail'],
    indirectInterests: ['Practical work / repairs / gardening'],
    domainSkills: ['Retail / customer service'],
    supportingSkills: [],
    styles: ['Meeting and talking with people', 'Practical, hands-on work'],
    settings: ['Mostly indoors'],
    offersGuidedTraining: true,
    physicalTags: ['lifting', 'standing'],
    mentionsChecks: false,
    regularCommitment: false,
    keywords: ['shop', 'retail', 'donations', 'sorting', 'customers', 'sales', 'till'],
  },
  TOM005: {
    directInterests: ['Retail'],
    indirectInterests: ['Practical work / repairs / gardening'],
    domainSkills: ['Retail / customer service'],
    supportingSkills: ['Communication / listening'],
    styles: ['Meeting and talking with people', 'Practical, hands-on work'],
    settings: ['Mostly indoors'],
    offersGuidedTraining: true,
    physicalTags: ['lifting', 'standing'],
    mentionsChecks: false,
    regularCommitment: false,
    keywords: ['shop', 'retail', 'donations', 'sorting', 'displays', 'customers', 'red cross'],
  },
  TOM006: {
    directInterests: ['Working with animals'],
    indirectInterests: ['Practical work / repairs / gardening'],
    domainSkills: ['Animal care'],
    supportingSkills: [],
    styles: ['Practical, hands-on work'],
    settings: ['Mixture'],
    offersGuidedTraining: true,
    physicalTags: ['lifting', 'standing', 'bending', 'demanding', 'outdoor'],
    mentionsChecks: true,
    regularCommitment: false,
    keywords: ['animal', 'animals', 'dogs', 'cats', 'shelter', 'rspca'],
  },
  TOM007: {
    directInterests: ['Practical work / repairs / gardening'],
    indirectInterests: ['Working with animals'],
    domainSkills: [],
    supportingSkills: [],
    styles: ['Working quietly behind the scenes', 'Practical, hands-on work'],
    settings: ['Mostly indoors'],
    offersGuidedTraining: true,
    physicalTags: ['lifting', 'standing'],
    mentionsChecks: false,
    regularCommitment: false,
    keywords: ['laundry', 'sorting', 'donations', 'behind', 'rspca'],
  },
  TOM008: {
    directInterests: ['Practical work / repairs / gardening'],
    indirectInterests: ['Working with animals'],
    domainSkills: ['Gardening', 'Trade / repairs'],
    supportingSkills: [],
    styles: ['Practical, hands-on work', 'Working quietly behind the scenes'],
    settings: ['Mostly outdoors'],
    offersGuidedTraining: true,
    physicalTags: ['lifting', 'bending', 'demanding', 'outdoor'],
    mentionsChecks: false,
    regularCommitment: false,
    keywords: ['garden', 'gardening', 'outdoor', 'maintenance', 'tools', 'rspca'],
  },
  TOM009: {
    directInterests: ['Working with animals'],
    indirectInterests: ['Helping people'],
    domainSkills: ['Animal care'],
    supportingSkills: ['Communication / listening'],
    styles: ['Meeting and talking with people', 'Practical, hands-on work'],
    settings: ['Mixture'],
    offersGuidedTraining: true,
    physicalTags: ['lifting', 'bending', 'demanding'],
    mentionsChecks: true,
    regularCommitment: false,
    keywords: ['animals', 'paws', 'group', 'sessions', 'program'],
  },
  TOM010: {
    directInterests: ['Cooking and food preparation'],
    indirectInterests: ['Retail'],
    domainSkills: ['Cooking and food preparation', 'Retail / customer service'],
    supportingSkills: ['Communication / listening'],
    styles: ['Meeting and talking with people', 'Practical, hands-on work'],
    settings: ['Mostly indoors'],
    offersGuidedTraining: true,
    physicalTags: ['lifting', 'standing', 'demanding'],
    mentionsChecks: false,
    regularCommitment: false,
    keywords: ['cafe', 'coffee', 'barista', 'kitchen', 'cooking', 'food', 'cashier'],
  },
  TOM011: {
    directInterests: ['Cooking and food preparation', 'Helping people'],
    indirectInterests: [],
    domainSkills: ['Cooking and food preparation'],
    supportingSkills: ['Communication / listening'],
    styles: ['Meeting and talking with people', 'Practical, hands-on work'],
    settings: ['Mixture'],
    offersGuidedTraining: true,
    physicalTags: ['lifting', 'standing', 'demanding'],
    mentionsChecks: true,
    regularCommitment: false,
    keywords: ['breakfast', 'cooking', 'food', 'outreach', 'homeless', 'serving'],
  },
  TOM012: {
    directInterests: ['Helping people', 'Older people'],
    indirectInterests: [],
    domainSkills: ['Older people'],
    supportingSkills: ['Communication / listening'],
    styles: ['Meeting and talking with people'],
    settings: ['Mostly indoors', 'Mixture'],
    offersGuidedTraining: true,
    physicalTags: [],
    mentionsChecks: true,
    regularCommitment: true,
    keywords: ['social', 'hobbies', 'companionship', 'conversation', 'older', 'bluecare'],
  },
};

function getArrayAnswer(answers: AnswersState, key: string): string[] {
  const val = answers[key];
  return Array.isArray(val) ? val : [];
}

function getStringAnswer(answers: AnswersState, key: string): string {
  const val = answers[key];
  return typeof val === 'string' ? val.trim() : '';
}

function formatList(items: string[]): string {
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

export function matchOpportunities(
  opportunities: OpportunityRecord[],
  answers: AnswersState
): OpportunityMatch[] {
  const rawInterests = getArrayAnswer(answers, 'interests');
  const interests = rawInterests.filter((item) => item !== 'Not sure yet');

  const rawSkills = getArrayAnswer(answers, 'skills');
  const skills = rawSkills.filter((item) => item !== 'Other / not sure');

  const preferredActivities = getArrayAnswer(answers, 'preferredActivity').filter(
    (item) => item !== 'No preference'
  );
  const preferredSettings = getArrayAnswer(answers, 'preferredSetting').filter(
    (item) => item !== 'No preference'
  );
  const learning = getStringAnswer(answers, 'learning');
  const availability = getArrayAnswer(answers, 'availability');
  const frequency = getStringAnswer(answers, 'frequency');
  const travelDistance = getStringAnswer(answers, 'travelDistance');
  const transportOptions = getArrayAnswer(answers, 'transport');
  const activitiesToAvoid = getArrayAnswer(answers, 'activitiesToAvoid').filter(
    (item) => item !== 'No restrictions' && item !== 'Discuss'
  );
  const trainingChecks = getStringAnswer(answers, 'trainingChecks');
  const anythingElse = getStringAnswer(answers, 'anythingElse').toLowerCase();

  const hasOwnCar = transportOptions.includes('I have my own car and can drive');

  // Explicit inability or refusal statements in free-text notes (hard filters)
  const explicitlyCannotDrive =
    /\b(no licen[cs]e|don'?t have a licen[cs]e|do not have a licen[cs]e|lost (?:my )?licen[cs]e|suspended licen[cs]e|expired licen[cs]e|don'?t drive|do not drive|can'?t drive|cannot drive|unable to drive|no longer drive|stopped driving|never driven|not able to drive)\b/i.test(
      anythingElse
    );
  const explicitlyNoCar =
    /\b(no car|don'?t have a car|do not have a car|without a car|no vehicle|no access to a (?:car|vehicle)|car is broken|sold my car)\b/i.test(
      anythingElse
    );
  const explicitlyCannotCompleteAllChecks =
    /\b(cannot|can'?t|unable to|will not|won'?t|refuse to|not able to|ineligible for|won'?t pass|cannot pass|can'?t pass|cannot get|can'?t get|cannot complete|can'?t complete|no)\s+(?:complete\s+|do\s+|get\s+|pass\s+|obtain\s+|undergo\s+|provide\s+)?(?:a\s+)?(?:background checks?|screening|checks?)\b|\bnot willing to (?:do|complete|undergo) (?:background |police )?checks?\b/i.test(
      anythingElse
    );
  const explicitlyCannotPoliceCheck =
    /\b(cannot|can'?t|unable to|will not|won'?t|refuse to|not able to|ineligible for|won'?t pass|cannot pass|can'?t pass|cannot get|can'?t get|cannot complete|can'?t complete|no)\s+(?:complete\s+|do\s+|get\s+|pass\s+|obtain\s+|undergo\s+|provide\s+)?(?:a\s+)?police checks?\b/i.test(
      anythingElse
    );
  const explicitlyCannotBlueCard =
    /\b(cannot|can'?t|unable to|will not|won'?t|refuse to|not able to|ineligible for|won'?t pass|cannot pass|can'?t pass|cannot get|can'?t get|cannot complete|can'?t complete|no)\s+(?:complete\s+|do\s+|get\s+|pass\s+|obtain\s+|undergo\s+|provide\s+)?(?:a\s+)?(?:blue card|working with children)\b/i.test(
      anythingElse
    );
  const explicitlyCannotFoodSafety =
    /\b(cannot|can'?t|unable to|will not|won'?t|refuse to|not able to)\s+(?:complete\s+|do\s+|get\s+)?food\s+(?:safety|handling)\b/i.test(
      anythingElse
    );

  const hasSelectedInterests = interests.length > 0;

  const scored: Array<
    OpportunityMatch & {
      tier: number;
      directInterestCount: number;
      excluded: boolean;
    }
  > = opportunities.map((opp) => {
    const profile = OPPORTUNITY_PROFILES[opp['Opportunity ID']] ?? {
      directInterests: [],
      indirectInterests: [],
      domainSkills: [],
      supportingSkills: [],
      styles: [],
      settings: [],
      offersGuidedTraining: true,
      physicalTags: [],
      mentionsChecks: false,
      requiresDriving: false,
      regularCommitment: false,
      keywords: [],
    };

    let score = 0;
    let directInterestCount = 0;
    let indirectInterestCount = 0;
    let domainSkillCount = 0;
    let keywordMatchCount = 0;
    let styleOrSettingCount = 0;
    let excluded = false;

    const matchReasons: string[] = [];
    const detailsToConfirm: string[] = [];
    const physicalFlags: string[] = [];
    const checkFlags: string[] = [];

    // 1. Interests (strongest weight — direct alignment with primary category and activity)
    const matchedDirectInterests = interests.filter((item) =>
      profile.directInterests.includes(item)
    );
    const matchedIndirectInterests = interests.filter((item) =>
      profile.indirectInterests.includes(item)
    );

    if (matchedDirectInterests.length > 0) {
      score += matchedDirectInterests.length * 40;
      directInterestCount = matchedDirectInterests.length;
      matchReasons.push(
        `Direct match for ${formatList(matchedDirectInterests.map((s) => s.toLowerCase()))} (${opp['Primary category']}: ${opp['Interests to match']}).`
      );
    } else if (matchedIndirectInterests.length > 0) {
      score += matchedIndirectInterests.length * 10;
      indirectInterestCount = matchedIndirectInterests.length;
      matchReasons.push(
        `Indirect connection to ${formatList(matchedIndirectInterests.map((s) => s.toLowerCase()))}; primary focus is ${opp['Primary category'].toLowerCase()}.`
      );
    }

    // 2. Skills and experience (supporting signal only; never creates a strong match alone)
    const matchedDomainSkills = skills.filter((item) =>
      profile.domainSkills.includes(item)
    );
    const matchedSupportingSkills = skills.filter((item) =>
      profile.supportingSkills.includes(item)
    );
    const allMatchedSkills = [...matchedDomainSkills, ...matchedSupportingSkills];

    if (matchedDomainSkills.length > 0) {
      score += matchedDomainSkills.length * 12;
      domainSkillCount = matchedDomainSkills.length;
    }
    if (matchedSupportingSkills.length > 0) {
      score += matchedSupportingSkills.length * 4;
    }

    if (allMatchedSkills.length > 0) {
      if (directInterestCount > 0 || indirectInterestCount > 0) {
        matchReasons.push(
          `Supported by your ${formatList(allMatchedSkills.map((s) => s.toLowerCase()))} experience (skills listed: ${opp['Matching skills / attributes']}).`
        );
      } else if (!hasSelectedInterests && matchedDomainSkills.length > 0) {
        matchReasons.push(
          `Matches your ${formatList(matchedDomainSkills.map((s) => s.toLowerCase()))} experience (no specific interests selected).`
        );
      }
    }

    // Optional Q12 notes keyword alignment
    if (anythingElse) {
      const matchedKeywords = profile.keywords.filter((kw) => anythingElse.includes(kw));
      if (matchedKeywords.length > 0) {
        score += 14;
        keywordMatchCount = matchedKeywords.length;
        matchReasons.push(
          `Connects with your notes (${matchedKeywords.slice(0, 2).join(', ')}).`
        );
      }
    }

    // 3. Preferred working style (Q2)
    if (preferredActivities.length > 0) {
      const matchedStyles = preferredActivities.filter((style) =>
        profile.styles.includes(style)
      );
      if (matchedStyles.length > 0) {
        score += matchedStyles.length * 8;
        styleOrSettingCount += matchedStyles.length;
        matchReasons.push(
          `Fits your preference for ${formatList(matchedStyles.map((s) => s.toLowerCase()))}.`
        );
      }
    }

    // 4. Preferred indoor/outdoor setting (Q3)
    if (preferredSettings.length > 0) {
      const matchedSettings = preferredSettings.filter((setting) =>
        profile.settings.includes(setting)
      );
      if (matchedSettings.length > 0) {
        score += matchedSettings.length * 8;
        styleOrSettingCount += matchedSettings.length;
        matchReasons.push(
          `Matches your ${formatList(matchedSettings.map((s) => s.toLowerCase()))} setting preference.`
        );
      } else if (profile.settings.includes('Mixture')) {
        score += 3;
        styleOrSettingCount += 1;
        matchReasons.push('Includes both indoor and outdoor tasks (exact setting to confirm).');
      }
    }

    // 5. Learning preference (Q5)
    if (learning === 'Yes' || learning === 'Yes with guidance') {
      if (profile.offersGuidedTraining) {
        score += 4;
        if (directInterestCount > 0 || domainSkillCount > 0 || styleOrSettingCount > 0) {
          matchReasons.push(`Training / support to confirm: ${opp['Training / support']}.`);
        }
      }
    } else if (learning === 'Prefer existing skills' && matchedDomainSkills.length > 0) {
      score += 3;
    }

    // 6. Availability, frequency, travel, transport (only where supported by data)
    if (frequency && profile.regularCommitment) {
      if (
        frequency === 'Weekly' ||
        frequency === 'Fortnightly' ||
        frequency === 'Several times weekly' ||
        frequency === 'Flexible'
      ) {
        score += 3;
      } else {
        detailsToConfirm.push(
          `Commitment to confirm: listing notes "${opp['Commitment / availability']}", while you selected ${frequency.toLowerCase()}.`
        );
      }
    }

    if (availability.length > 0 && !availability.includes('Flexible')) {
      detailsToConfirm.push(
        `Days and roster to confirm (${opp['Commitment / availability']}).`
      );
    } else {
      detailsToConfirm.push(`Commitment / availability: ${opp['Commitment / availability']}.`);
    }

    if (
      travelDistance === '5 km' ||
      travelDistance === '10 km' ||
      travelDistance === '20 km'
    ) {
      detailsToConfirm.push(
        `Location is listed as ${opp.Location}; confirm exact suburb or site against your ${travelDistance} travel preference.`
      );
    }

    const prefersNearbyOrNonCar = transportOptions.filter(
      (item) => item !== 'I have my own car and can drive'
    );
    const fixedSiteIds = ['TOM004', 'TOM005', 'TOM006', 'TOM007', 'TOM008', 'TOM009', 'TOM010', 'TOM011'];
    const variableLocationIds = ['TOM001', 'TOM002', 'TOM003', 'TOM012'];

    if (transportOptions.length > 0) {
      if (prefersNearbyOrNonCar.length > 0 && fixedSiteIds.includes(opp['Opportunity ID'])) {
        score += 3;
      } else if (hasOwnCar && variableLocationIds.includes(opp['Opportunity ID'])) {
        score += 2;
      }

      if (prefersNearbyOrNonCar.length > 0) {
        detailsToConfirm.push(
          `Confirm exact ${opp.Location} site location and access (${formatList(
            prefersNearbyOrNonCar.map((item) => item.toLowerCase())
          )}).`
        );
      }
    }

    // Mandatory requirement hard filters (Rules 1, 2, 4, 5)
    // Learning a new skill does not override a mandatory licence, check, or eligibility requirement.
    if (profile.requiresDriving) {
      const hasDrivingCapability =
        (skills.includes('Driving') || hasOwnCar) && !explicitlyCannotDrive;
      const hasSuitableVehicle =
        (hasOwnCar || (transportOptions.length === 0 && skills.includes('Driving'))) &&
        !explicitlyNoCar;

      if (!hasDrivingCapability || !hasSuitableVehicle) {
        excluded = true;
      } else {
        if (transportOptions.length === 0) {
          detailsToConfirm.push(
            'Vehicle access and arrangements must be confirmed directly (transport preference was not specified).'
          );
        }
        if (!skills.includes('Driving')) {
          detailsToConfirm.push(
            'Driving experience and valid licence criteria must be confirmed (not listed in selected skills).'
          );
        }
      }
    }

    // 7. Physical preferences (flag possible conflicts; do not assume unstated demands)
    if (activitiesToAvoid.length > 0) {
      const conflictMap: Array<{
        avoid: string;
        tag: 'lifting' | 'standing' | 'bending' | 'demanding' | 'outdoor';
      }> = [
        { avoid: 'Heavy lifting', tag: 'lifting' },
        { avoid: 'Prolonged standing', tag: 'standing' },
        { avoid: 'Bending / kneeling', tag: 'bending' },
        { avoid: 'Demanding work', tag: 'demanding' },
        { avoid: 'Hot-weather outdoor work', tag: 'outdoor' },
      ];

      const matchedConflicts = conflictMap
        .filter(
          (entry) =>
            activitiesToAvoid.includes(entry.avoid) &&
            profile.physicalTags.includes(entry.tag)
        )
        .map((entry) => entry.avoid.toLowerCase());

      if (matchedConflicts.length > 0) {
        score -= matchedConflicts.length * 6;
        physicalFlags.push(
          `Possible conflict with avoiding ${formatList(matchedConflicts)} — listing notes: "${opp['Physical considerations']}".`
        );
      }
    }

    // 8. Requirements, checks, and training details to confirm (strictly from JSON)
    const combinedReqText =
      `${opp['Essential requirements']} ${opp['Requirements to confirm']}`.toLowerCase();

    const knownCheckTerms: string[] = [];
    if (combinedReqText.includes('police check')) knownCheckTerms.push('Police check');
    if (combinedReqText.includes('blue card')) knownCheckTerms.push('Blue Card');
    if (combinedReqText.includes('screening')) knownCheckTerms.push('screening');
    if (
      combinedReqText.includes('valid licence') ||
      combinedReqText.includes('licence class')
    ) {
      knownCheckTerms.push('licence checks');
    }

    // Explicit inability in volunteer notes excludes affected roles (Rule 5)
    if (profile.mentionsChecks) {
      if (
        explicitlyCannotCompleteAllChecks ||
        (explicitlyCannotPoliceCheck && combinedReqText.includes('police check')) ||
        (explicitlyCannotBlueCard && combinedReqText.includes('blue card'))
      ) {
        excluded = true;
      }
    }
    if (explicitlyCannotFoodSafety && combinedReqText.includes('food safety')) {
      excluded = true;
    }

    if (opp['Requirements to confirm']) {
      detailsToConfirm.push(`Requirements to confirm: ${opp['Requirements to confirm']}.`);
    }

    if (
      opp['Essential requirements'] &&
      opp['Essential requirements'] !== 'None established in this experiment'
    ) {
      detailsToConfirm.push(`Essential requirements: ${opp['Essential requirements']}.`);
    }

    if (opp['Opportunity ID'] === 'TOM008') {
      detailsToConfirm.push(
        'Confirm whether maintenance tasks require particular trade qualifications.'
      );
    }

    // Preferences like avoiding background checks reduce ranking and display a warning,
    // without automatically excluding the role unless explicitly unable to complete them.
    if (profile.mentionsChecks || knownCheckTerms.length > 0) {
      const checkLabelList =
        knownCheckTerms.length > 0 ? formatList(knownCheckTerms) : 'screening or checks';

      if (trainingChecks === 'Prefer roles without checks') {
        score -= 14;
        checkFlags.push(
          `You selected "Prefer roles without checks", while this role lists ${checkLabelList} to confirm. Exact check requirements must be confirmed with the organisation.`
        );
      } else if (trainingChecks === 'Depends' || trainingChecks === 'Discuss') {
        score -= 5;
        checkFlags.push(
          `You selected "${trainingChecks}" for training and checks, and this role lists ${checkLabelList}. Confirm exact requirements with the organisation.`
        );
      }
    }

    if (opp['Training / support']) {
      detailsToConfirm.push(`Training & support: ${opp['Training / support']}.`);
    }

    if (opp['Physical considerations'] && physicalFlags.length === 0) {
      detailsToConfirm.push(`Physical considerations: ${opp['Physical considerations']}.`);
    }

    // Determine suitability tier:
    // Tier 3: Direct interest match (or explicit activity keyword match when interests weren't specified)
    // Tier 2: Direct activity keyword match in notes, or domain-skill match when no interests were selected
    // Tier 0: Indirect, weak style-only, or excluded — never include in main recommendations
    let tier = 0;

    if (!excluded) {
      if (hasSelectedInterests) {
        if (directInterestCount > 0) {
          tier = 3;
        } else if (keywordMatchCount > 0) {
          tier = 2;
        }
      } else if (domainSkillCount > 0 || keywordMatchCount > 0) {
        tier = keywordMatchCount > 0 ? 3 : 2;
      }
    }

    return {
      opportunity: opp,
      score,
      matchReasons,
      detailsToConfirm,
      physicalFlags,
      checkFlags: checkFlags.length > 0 ? checkFlags : undefined,
      tier,
      directInterestCount,
      excluded,
    };
  });

  const suitable = scored.filter((item) => !item.excluded && item.tier > 0);

  // Rank strictly by tier (direct interest/activity > skill), then direct interest count, then score
  const ranked = [...suitable].sort((a, b) => {
    if (b.tier !== a.tier) return b.tier - a.tier;
    if (b.directInterestCount !== a.directInterestCount) {
      return b.directInterestCount - a.directInterestCount;
    }
    return b.score - a.score;
  });

  return ranked
    .slice(0, 3)
    .map(({ tier: _t, directInterestCount: _d, excluded: _e, ...match }) => match);
}
