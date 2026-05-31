export const DEFAULT_PARTICIPANT_COUNT = 8;
export const DEFAULT_PARTICIPANT_MODE = 'team';
export const TEAM_COUNT = DEFAULT_PARTICIPANT_COUNT;
export const TOTAL_QUESTIONS = 6;
export const QUESTION_DURATION_SECONDS = 60;
export const SESSION_POLL_INTERVAL_MS = 2000;

export const PARTICIPANT_PRESETS = [
  {
    id: 'teams-8',
    label: '8모둠',
    description: '모둠 대항 수업에 맞는 기본 구성',
    count: 8,
    mode: 'team',
  },
  {
    id: 'students-30',
    label: '30명',
    description: '학생 1인 1기기 활동에 맞는 개인 구성',
    count: 30,
    mode: 'student',
  },
];

export function getParticipantPresetById(presetId) {
  return PARTICIPANT_PRESETS.find((preset) => preset.id === presetId) || PARTICIPANT_PRESETS[0];
}

export function resolveParticipantSettings(source = {}) {
  if (typeof source === 'string') {
    return getParticipantPresetById(source);
  }

  if (source?.participantPresetId) {
    return getParticipantPresetById(source.participantPresetId);
  }

  const requestedCount = Number(source?.participantCount);
  const requestedMode =
    source?.participantMode === 'student' || requestedCount === 30 ? 'student' : DEFAULT_PARTICIPANT_MODE;

  const matchedPreset = PARTICIPANT_PRESETS.find(
    (preset) => preset.count === requestedCount && preset.mode === requestedMode,
  );

  return matchedPreset || PARTICIPANT_PRESETS[0];
}

export function buildParticipantNumbers(participantCount = DEFAULT_PARTICIPANT_COUNT) {
  return Array.from({ length: participantCount }, (_, index) => index + 1);
}

export function createEmptyAnswers(participantCount = DEFAULT_PARTICIPANT_COUNT) {
  const answers = {};

  for (const participantNumber of buildParticipantNumbers(participantCount)) {
    answers[String(participantNumber)] = Array(TOTAL_QUESTIONS).fill(null);
  }

  return answers;
}

export function createEmptyScores(participantCount = DEFAULT_PARTICIPANT_COUNT) {
  const scores = {};

  for (const participantNumber of buildParticipantNumbers(participantCount)) {
    scores[String(participantNumber)] = Array(TOTAL_QUESTIONS).fill(0);
  }

  return scores;
}

export function getDefaultParticipantName(participantNumber, participantMode = DEFAULT_PARTICIPANT_MODE) {
  return participantMode === 'student' ? `${participantNumber}번` : `${participantNumber}모둠`;
}

export const getDefaultTeamName = getDefaultParticipantName;

export function getParticipantUnitLabel(participantMode = DEFAULT_PARTICIPANT_MODE) {
  return participantMode === 'student' ? '명' : '모둠';
}

export function getParticipantSelectorLabel(participantMode = DEFAULT_PARTICIPANT_MODE) {
  return participantMode === 'student' ? '번호' : '모둠';
}
