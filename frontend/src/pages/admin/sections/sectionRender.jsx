import React, { useState } from 'react';
import { sameContestantName } from '../../../utils/contestantNames';
import CriteriaManager from './CreteriaManager';
import AiCriteriaSuggest from './AiCriteriaSuggest';
import { useContestContext } from '../../../context/ContestContext';
import {
  AIConfigSection, ContestantsSection,
  ContestInfoSection, OverviewSection,
  SystemConfigSection, JudgesSection
} from './index';

// ─── MAIN RENDER ──────────────────────────────────────────────────────────────

const SectionRender = ({
  activeNav,
  contestName, setContestName,
  contestType, setContestType,
  aiPrompt, setAiPrompt,
  aiProvider, setAiProvider,
  aiModel, setAiModel,
  uiMode, setUiMode,
  judgeCount, setJudgeCount,
  calculationType, setCalculationType,
  customBase, setCustomBase,
  tieBreakMethod, setTieBreakMethod,
  criteria, setCriteria,
  contestants, setContestants,
  newCrit, setNewCrit,
  newWeight, setNewWeight,
  newName, setNewName,
  totalWeight,
  setShowDeleteModal,
  schoolName, setSchoolName,
  portalName, setPortalName,
  schoolLogo, setSchoolLogo,
  backgroundLogo, setBackgroundLogo,
  primaryColor, setPrimaryColor,
  secondaryColor, setSecondaryColor,
  footerText, setFooterText,
  logoRadius, setLogoRadius,
  headerTemplate, setHeaderTemplate,
  aiGen,
}) => {
  const { isJudgeLocked } = useContestContext();
  const [contestantError, setContestantError] = useState('');

  const addCriterion = () => {
    if (!newCrit.trim()) return;
    setCriteria([...criteria, { id: Date.now().toString(), name: newCrit.trim(), weight: Number(newWeight) }]);
    setNewCrit('');
    setNewWeight(10);
  };

  const addContestant = () => {
    if (!newName.trim()) return;
    if (contestants.some((contestant) => sameContestantName(contestant.name, newName))) {
      setContestantError(`Contestant "${newName.trim()}" already exists in this contest. Use a different name.`);
      return;
    }
    const num = contestants.length + 1;
    setContestants([...contestants, { id: Date.now().toString(), name: newName.trim(), number: num }]);
    setNewName('');
    setContestantError('');
  };

  return (
    <>
      {activeNav === 'overview' && (
        <OverviewSection
          contestants={contestants} judgeCount={judgeCount} criteria={criteria}
          totalWeight={totalWeight} contestName={contestName} contestType={contestType}
          calculationType={calculationType} aiPrompt={aiPrompt} isJudgeLocked={isJudgeLocked}
          setShowDeleteModal={setShowDeleteModal}
          schoolLogo={schoolLogo} backgroundLogo={backgroundLogo}
          schoolName={schoolName} portalName={portalName} logoRadius={logoRadius}
        />
      )}
      {activeNav === 'contest' && (
        <ContestInfoSection contestName={contestName} setContestName={setContestName} contestType={contestType} setContestType={setContestType} />
      )}
      {activeNav === 'ai' && (
        <AIConfigSection
          aiPrompt={aiPrompt} setAiPrompt={setAiPrompt}
          aiProvider={aiProvider} setAiProvider={setAiProvider}
          aiModel={aiModel} setAiModel={setAiModel}
          uiMode={uiMode} setUiMode={setUiMode}
          contestants={contestants} criteria={criteria} contestName={contestName}
          aiGen={aiGen}
        />
      )}
      {activeNav === 'criteria' && (
        /* Two-column on wide screens; stacks with a generous gap on smaller ones */
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,520px)_minmax(0,1fr)]">
          <div>
            <div className="xl:sticky xl:top-6">
              <AiCriteriaSuggest setCriteria={setCriteria} contestName={contestName} />
            </div>
          </div>
          <CriteriaManager criteria={criteria} setCriteria={setCriteria} newCrit={newCrit} setNewCrit={setNewCrit} addCriterion={addCriterion} />
        </div>
      )}
      {activeNav === 'judges' && (
        <JudgesSection
          judgeCount={judgeCount} setJudgeCount={setJudgeCount}
          calculationType={calculationType} setCalculationType={setCalculationType}
          customBase={customBase} setCustomBase={setCustomBase}
          tieBreakMethod={tieBreakMethod} setTieBreakMethod={setTieBreakMethod}
        />
      )}
      {activeNav === 'contestants' && (
        <ContestantsSection contestants={contestants} setContestants={setContestants} newName={newName} setNewName={(value) => { setNewName(value); setContestantError(''); }} addContestant={addContestant} error={contestantError} />
      )}
      {activeNav === 'system' && (
        <SystemConfigSection
          schoolName={schoolName} setSchoolName={setSchoolName}
          portalName={portalName} setPortalName={setPortalName}
          schoolLogo={schoolLogo} setSchoolLogo={setSchoolLogo}
          backgroundLogo={backgroundLogo} setBackgroundLogo={setBackgroundLogo}
          primaryColor={primaryColor} setPrimaryColor={setPrimaryColor}
          secondaryColor={secondaryColor} setSecondaryColor={setSecondaryColor}
          footerText={footerText} setFooterText={setFooterText}
          logoRadius={logoRadius} setLogoRadius={setLogoRadius}
          headerTemplate={headerTemplate} setHeaderTemplate={setHeaderTemplate}
        />
      )}
    </>
  );
};

export default SectionRender;
